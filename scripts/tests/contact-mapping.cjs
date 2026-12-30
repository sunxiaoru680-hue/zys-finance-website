const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const os = require('node:os');
const path = require('node:path');
const fs = require('node:fs');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'zys-contact-tests-'));
execFileSync(process.execPath, [require.resolve('typescript/lib/tsc.js'), 'lib/contactOptions.ts', 'lib/hubspot.ts', '--module', 'commonjs', '--target', 'es2022', '--outDir', tmp, '--skipLibCheck']);
const opt = require(path.join(tmp, 'contactOptions.js'));
const hub = require(path.join(tmp, 'hubspot.js'));
const sample = {
  firstName: 'Fixture', lastName: 'Only', company: '', country: '',
  email: 'fixture@example.invalid', whatsapp: '', budget: '', message: 'Local mock only'
};
const ids = opt.contactServiceOptions.map(x => x.value);
const assertService = (properties, service) => {
  assert.match(properties.zys_message, new RegExp('Service requested: ' + service.label.replace(/[.*+?^$${}()|[\]\\]/g, '\\$&')));
};

test('Nine distinct public IDs resolve exactly and preserve actual label', () => {
  assert.equal(ids.length, 9);
  assert.equal(new Set(ids).size, ids.length);
  for(const service of opt.contactServiceOptions){
    assert.equal(opt.normalizeContactService(service.value), service.value);
    assert.equal(opt.normalizeContactService(service.label), service.value);
    assertService(hub.buildHubSpotContactProperties({...sample,serviceInterested:service.value}, ''),service);
  }
  assert.equal(opt.normalizeContactService('Other'), 'legacy-other');
  assert.equal(opt.normalizeContactService('Accounting Service'),'audit-services');
  assert.equal(opt.normalizeContactService('unknown'), '');
  assert.equal(opt.normalizeContactService('__proto__'), '');
});

test('Live schema mock: exact labels win and every selected category uses its own enum', () => {
  const options = opt.contactServiceOptions.map((s,i)=>({label:s.label,value:'CRM'+i}));
  for(let i=0;i<opt.contactServiceOptions.length;i++){
    const s=opt.contactServiceOptions[i];
    const value=opt.resolveHubSpotServiceValue(s.value, options);
    assert.equal(value,'CRM'+i);
    const payload=hub.buildHubSpotContactProperties({...sample,serviceInterested:s.value},value);
    assert.equal(payload.zys_service_interested,'CRM'+i);
    assertService(payload,s);
  }
  assert.equal(opt.resolveHubSpotServiceValue('audit-services',[{label:'Audit services',value:'AUDIT',hidden:true}]), '');
  assert.equal(opt.resolveHubSpotServiceValue('audit-services',[{label:'Accounting Service',value:'Accounting Service'},{label:'Other',value:'Other'}]), '');
});

test('Legacy schema mock: never silently misclassify audit, license, foreign investment', async () => {
  const old = ['Tax Consulting', 'VAccounting & bookkeeping', 'Tax planning', 'Accounting Service', 'China Company Registration', 'Visa Service', 'Overseas Company Registration', 'Other'].map(x=>({label:x,value:x}));
  process.env.HUBSPOT_PRIVATE_APP_TOKEN='mock-not-real';
  let payload;
  const original = global.fetch;
  global.fetch = async (url, init) => {
    if (url.includes('/crm/v3/properties/')) return Response.json({type:'enumeration',options:old});
    if (url.endsWith('/search')) return Response.json({results:[]});
    if (url.endsWith('/contacts')) { payload=JSON.parse(init.body).properties; return Response.json({id:'fixture'}); }
    throw new Error('Unexpected mock path '+url);
  };
  try {
    for(const service of opt.contactServiceOptions) {
      await hub.createOrUpdateHubSpotContact({...sample,serviceInterested:service.value});
      assertService(payload,service);
      if(['audit-services','business-license','foreign-investment'].includes(service.value)) assert.ok(!('zys_service_interested' in payload));
      else assert.ok(old.some(x=>x.value===payload.zys_service_interested));
    }
  } finally {global.fetch=original;delete process.env.HUBSPOT_PRIVATE_APP_TOKEN}
});

test('Schema access unavailable and obsolete enum rejected: retry only the rejected write', async () => {
  process.env.HUBSPOT_PRIVATE_APP_TOKEN='mock-not-real';
  let posts=0, final;
  const original=global.fetch;
  global.fetch=async (url, init)=>{
    if(url.includes('/crm/v3/properties/')) return Response.json({message:'Missing read scope'}, {status:403});
    if(url.endsWith('/search')) return Response.json({results:[{id:'existing-fixture'}]});
    if(url.endsWith('/existing-fixture')){
      posts++;
      final=JSON.parse(init.body).properties;
      if(posts===1) return Response.json({message:'INVALID_OPTION: zys_service_interested',category:'VALIDATION_ERROR'}, {status:400});
      return Response.json({id:'existing-fixture'});
    }
    throw new Error('Unexpected path');
  };
  try {
    await hub.createOrUpdateHubSpotContact({...sample,serviceInterested:'accounting-bookkeeping'});
    assert.equal(posts,2);
    assert.ok(!('zys_service_interested' in final));
    assert.match(final.zys_message,/Accounting & bookkeeping/);
  } finally {global.fetch=original;delete process.env.HUBSPOT_PRIVATE_APP_TOKEN}
});
