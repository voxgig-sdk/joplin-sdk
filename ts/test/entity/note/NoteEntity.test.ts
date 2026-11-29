

import Path from 'node:path'
import * as Fs from 'node:fs'

import { test, describe, afterEach } from 'node:test'
import assert from 'node:assert'
import { createLiveTransport } from '../../live-runner'
import { runLiveEntity } from '../../live-entity'


import { JoplinSDK, BaseFeature, config, stdutil } from '../../..'

import {
  envOverride,
  liveClientOptions,
  liveDelay,
  loadEnvLocal,
  makeCtrl,
  makeMatch,
  makeReqdata,
  makeStepData,
  makeValid,
  maybeSkipControl,
} from '../../utility'


loadEnvLocal(__dirname + '/../../../../.env.local')


describe('NoteEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when JOPLIN_TEST_LIVE=TRUE.
  afterEach(liveDelay('JOPLIN_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = JoplinSDK.test()
    const ent = testsdk.Note()
    assert(null != ent)
  })


  class FailHook extends BaseFeature {
    name = 'failhook'
    version = '0.0.1'
    active = true
    unexpected = 0
    init() { }
    PreSpec() { throw new Error('note hook failed') }
    PreUnexpected() { this.unexpected++ }
  }

  test('stream-error', async () => {
    const offline = { net: { offline: true } }
    await assert.rejects(async () => {
      for await (const _item of JoplinSDK.test(offline).Note().stream('list')) { }
    }, /offline/)

    for await (const _item of JoplinSDK.test(offline).Note()
      .stream('list', undefined, { ctrl: { throw: false } })) { }

    if (null != (config as any).feature?.rbac) {
      const denied = JoplinSDK.test(undefined, { feature: { rbac: { active: true, deny: true } } })
      await assert.rejects(async () => {
        for await (const _item of denied.Note().stream('list')) { }
      }, (err: any) => 'rbac_denied' === err.code)
    }
  })

  test('stream-ctrl', async () => {
    const explain: any = {}
    const ctrl: any = { explain }
    for await (const _item of JoplinSDK.test().Note().stream('list', undefined, { ctrl })) { }
    assert.deepStrictEqual(Object.keys(ctrl), ['explain'])
    assert(explain === ctrl.explain && 0 < Object.keys(explain).length)
  })

  test('unexpected', async () => {
    const hook = new FailHook()
    const client = new JoplinSDK({ feature: { test: { active: true } }, extend: [hook] })
    await assert.rejects(client.Note().list(), /hook failed/)
    assert(0 < hook.unexpected)

    const fired = hook.unexpected
    assert.strictEqual(await client.Note().list(undefined, { throw: false }), undefined)
    assert(fired < hook.unexpected)
  })

  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = JoplinSDK.test(undefined, { feature: { validate: { active: true } } })
    await assert.rejects(client.Note().list({"field":1} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.JOPLIN_TEST_LIVE
    for (const op of ['create', 'list', 'update', 'load', 'remove']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'note.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"altitude":{"a":true,"h":"Altitude","n":"altitude","r":false,"t":"`$NUMBER`","key$":"altitude","index$":0},"author":{"a":true,"h":"Author","n":"author","r":false,"t":"`$STRING`","key$":"author","index$":1},"body":{"a":true,"h":"Body","n":"body","r":false,"sh":"The note body, in Markdown.","t":"`$STRING`","key$":"body","index$":2},"created_time":{"a":true,"h":"Created Time","n":"created_time","r":false,"sh":"When the note was created.","t":"`$INTEGER`","key$":"created_time","index$":3},"id":{"a":true,"h":"Id","n":"id","r":false,"t":"`$STRING`","key$":"id","index$":4},"is_conflict":{"a":true,"h":"Is Conflict","n":"is_conflict","r":false,"sh":"Tells whether the note is a conflict or not.","t":"`$INTEGER`","key$":"is_conflict","index$":5},"is_todo":{"a":true,"h":"Is Todo","n":"is_todo","r":false,"sh":"Tells whether this note is a to-do or not.","t":"`$INTEGER`","key$":"is_todo","index$":6},"latitude":{"a":true,"h":"Latitude","n":"latitude","r":false,"t":"`$NUMBER`","key$":"latitude","index$":7},"longitude":{"a":true,"h":"Longitude","n":"longitude","r":false,"t":"`$NUMBER`","key$":"longitude","index$":8},"markup_language":{"a":true,"h":"Markup Language","n":"markup_language","r":false,"sh":"1 for Markdown, 2 for HTML.","t":"`$INTEGER`","key$":"markup_language","index$":9},"parent_id":{"a":true,"h":"Parent Id","n":"parent_id","r":false,"sh":"ID of the notebook that contains this note.","t":"`$STRING`","key$":"parent_id","index$":10},"source_url":{"a":true,"h":"Source Url","n":"source_url","r":false,"sh":"The full URL where the note comes from.","t":"`$STRING`","key$":"source_url","index$":11},"title":{"a":true,"h":"Title","n":"title","r":false,"sh":"The note title.","t":"`$STRING`","key$":"title","index$":12},"todo_completed":{"a":true,"h":"Todo Completed","n":"todo_completed","r":false,"sh":"When the to-do was completed.","t":"`$INTEGER`","key$":"todo_completed","index$":13},"todo_due":{"a":true,"h":"Todo Due","n":"todo_due","r":false,"sh":"When the to-do is due.","t":"`$INTEGER`","key$":"todo_due","index$":14},"updated_time":{"a":true,"h":"Updated Time","n":"updated_time","r":false,"sh":"When the note was last updated.","t":"`$INTEGER`","key$":"updated_time","index$":15},"user_created_time":{"a":true,"h":"User Created Time","n":"user_created_time","r":false,"sh":"When the note was created.","t":"`$INTEGER`","key$":"user_created_time","index$":16},"user_updated_time":{"a":true,"h":"User Updated Time","n":"user_updated_time","r":false,"sh":"When the note was last updated.","t":"`$INTEGER`","key$":"user_updated_time","index$":17}},"id":{"field":"id","name":"id"},"name":"note","op":{"create":{"input":"data","name":"create","points":[{"a":true,"bf":["altitude","author","body","created_time","id","is_conflict","is_todo","latitude","longitude","markup_language","parent_id","source_url","title","todo_completed","todo_due","updated_time","user_created_time","user_updated_time"],"co":{"id":"POST /notes","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/notes","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"notes"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"},"list":{"input":"data","name":"list","points":[{"a":true,"co":{"id":"GET /notes/{id}/tags","source":"openapi3","version":2},"g":{"params":[{"a":true,"k":"param","n":"id","or":"id","r":true,"t":"`$STRING`","index$":0}],"query":[{"a":true,"explode":true,"k":"query","n":"field","or":"fields","r":false,"style":"form","t":"`$STRING`","index$":0}]},"k":"http","m":"GET","o":"/notes/{id}/tags","q":{"$action":"tag","exist":["id"]},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"notes"},{"var":"id"},{"lit":"tags"}],"t":{"page":{"more":"`body.has_more`"},"req":"`reqdata`","res":"`body.items`"},"index$":0},{"a":true,"co":{"id":"GET /notes","source":"openapi3","version":2},"g":{"query":[{"a":true,"explode":true,"k":"query","n":"field","or":"fields","r":false,"style":"form","t":"`$STRING`","index$":0},{"a":true,"explode":true,"k":"query","n":"order_by","or":"order_by","r":false,"style":"form","t":"`$STRING`","index$":1},{"a":true,"explode":true,"k":"query","n":"order_dir","or":"order_dir","r":false,"style":"form","t":"`$STRING`","index$":2},{"a":true,"ex":1,"explode":true,"k":"query","n":"page","or":"page","r":false,"style":"form","t":"`$INTEGER`","index$":3}]},"k":"http","m":"GET","o":"/notes","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"notes"}],"t":{"page":{"more":"`body.has_more`"},"req":"`reqdata`","res":"`body.items`"},"index$":1}],"key$":"list"},"load":{"input":"data","name":"load","points":[{"a":true,"co":{"id":"GET /notes/{id}","source":"openapi3","version":2},"g":{"params":[{"a":true,"k":"param","n":"id","or":"id","r":true,"t":"`$STRING`","index$":0}],"query":[{"a":true,"explode":true,"k":"query","n":"field","or":"fields","r":false,"style":"form","t":"`$STRING`","index$":0}]},"k":"http","m":"GET","o":"/notes/{id}","q":{"exist":["id"]},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"notes"},{"var":"id"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"load"},"remove":{"input":"data","name":"remove","points":[{"a":true,"co":{"id":"DELETE /notes/{id}","source":"openapi3","version":2},"g":{"params":[{"a":true,"k":"param","n":"id","or":"id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"DELETE","o":"/notes/{id}","q":{"exist":["id"]},"r":{},"s":[{"lit":"notes"},{"var":"id"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"remove"},"update":{"input":"data","name":"update","points":[{"a":true,"bf":["altitude","author","body","created_time","id","is_conflict","is_todo","latitude","longitude","markup_language","parent_id","source_url","title","todo_completed","todo_due","updated_time","user_created_time","user_updated_time"],"co":{"id":"PUT /notes/{id}","source":"openapi3","version":2},"g":{"params":[{"a":true,"k":"param","n":"id","or":"id","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"PUT","o":"/notes/{id}","q":{"exist":["id"]},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"notes"},{"var":"id"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"update"}},"relations":{"ancestors":[]},"fact":{"desc":{"cell":"","code":"","codecell":"","flat":"","inline":"","label":"","link":"","raw":"","text":"","vendor":true}},"key$":"note","name__orig":"note","Name":"Note","name_":"note","name-":"note","NAME":"NOTE","index$":1}, {"active":true,"entity":"note","key$":"BasicNoteFlow","kind":"basic","name":"BasicNoteFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"note_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0},{"a":true,"d":{},"i":{},"m":{},"o":"list","s":[],"v":[{"apply":"ItemExists","def":{"ref":"note_ref01"}}],"index$":1},{"a":true,"d":{},"i":{"ref":"note_ref01","srcdatavar":"note_ref01_data","suffix":"_up0","textfield":"author"},"m":{},"o":"update","s":[{"apply":"TextFieldMark","def":{"mark":"Mark01-note_ref01"}}],"v":[],"index$":2},{"a":true,"d":{},"i":{"ref":"note_ref01","srcdatavar":"note_ref01_data","suffix":"_dt0"},"m":{"id":"note01"},"o":"load","s":[],"v":[{"apply":"TextFieldMark","def":{"mark":"Mark01-note_ref01"}}],"index$":3,"route":"GET /notes/{id}","record":{}},{"a":true,"d":{},"i":{"ref":"note_ref01","suffix":"_rm0"},"m":{"id":"note01"},"o":"remove","s":[],"v":[],"index$":4},{"a":true,"d":{},"i":{"suffix":"_rt0"},"m":{},"o":"list","s":[],"v":[{"apply":"ItemNotExists","def":{"ref":"note_ref01"}}],"index$":5}]}, 'Note', {"POST /notes":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"type":"object","properties":{"id":{"type":"string","key$":"id"},"parent_id":{"type":"string","description":"ID of the notebook that contains this note. Change this ID to move the note to a different notebook.","key$":"parent_id"},"title":{"type":"string","description":"The note title.","key$":"title"},"body":{"type":"string","description":"The note body, in Markdown. May also contain HTML.","key$":"body"},"created_time":{"type":"integer","description":"When the note was created.","key$":"created_time"},"updated_time":{"type":"integer","description":"When the note was last updated.","key$":"updated_time"},"is_conflict":{"type":"integer","description":"Tells whether the note is a conflict or not.","key$":"is_conflict"},"latitude":{"type":"number","key$":"latitude"},"longitude":{"type":"number","key$":"longitude"},"altitude":{"type":"number","key$":"altitude"},"author":{"type":"string","key$":"author"},"source_url":{"type":"string","description":"The full URL where the note comes from.","key$":"source_url"},"is_todo":{"type":"integer","description":"Tells whether this note is a to-do or not.","key$":"is_todo"},"todo_due":{"type":"integer","description":"When the to-do is due.","key$":"todo_due"},"todo_completed":{"type":"integer","description":"When the to-do was completed.","key$":"todo_completed"},"markup_language":{"type":"integer","description":"1 for Markdown, 2 for HTML.","key$":"markup_language"},"user_created_time":{"type":"integer","description":"When the note was created. May differ from created_time as the user can set it.","key$":"user_created_time"},"user_updated_time":{"type":"integer","description":"When the note was last updated. May differ from updated_time as the user can set it.","key$":"user_updated_time"}},"x-ref":"#/components/schemas/Note"}}}},"parameters":[]},"GET /notes/{id}/tags":{"protocol":"http","parameters":[{"name":"id","in":"path","required":true,"schema":{"type":"string"},"description":"The item ID.","x-ref":"#/components/parameters/id","index$":0},{"name":"fields","in":"query","required":false,"schema":{"type":"string"},"description":"Comma-separated list of properties to return. Request only what you need.","x-ref":"#/components/parameters/fields","index$":1}]},"GET /notes":{"protocol":"http","parameters":[{"name":"fields","in":"query","required":false,"schema":{"type":"string"},"description":"Comma-separated list of properties to return. Request only what you need.","x-ref":"#/components/parameters/fields","index$":0},{"name":"page","in":"query","required":false,"schema":{"type":"integer","default":1},"description":"1-based page number. Read has_more to know whether to ask for the next.","x-ref":"#/components/parameters/page","index$":1},{"name":"order_by","in":"query","required":false,"schema":{"type":"string"},"description":"Property to sort by, for example updated_time.","x-ref":"#/components/parameters/order_by","index$":2},{"name":"order_dir","in":"query","required":false,"schema":{"type":"string","enum":["ASC","DESC"]},"description":"Sort direction.","x-ref":"#/components/parameters/order_dir","index$":3}]},"GET /notes/{id}":{"protocol":"http","parameters":[{"name":"id","in":"path","required":true,"schema":{"type":"string"},"description":"The item ID.","x-ref":"#/components/parameters/id","index$":0},{"name":"fields","in":"query","required":false,"schema":{"type":"string"},"description":"Comma-separated list of properties to return. Request only what you need.","x-ref":"#/components/parameters/fields","index$":1}]},"DELETE /notes/{id}":{"protocol":"http","parameters":[{"name":"id","in":"path","required":true,"schema":{"type":"string"},"description":"The item ID.","x-ref":"#/components/parameters/id","index$":0}]},"PUT /notes/{id}":{"protocol":"http","requestBody":{"required":true,"content":{"application/json":{"schema":{"type":"object","properties":{"id":{"type":"string","key$":"id"},"parent_id":{"type":"string","description":"ID of the notebook that contains this note. Change this ID to move the note to a different notebook.","key$":"parent_id"},"title":{"type":"string","description":"The note title.","key$":"title"},"body":{"type":"string","description":"The note body, in Markdown. May also contain HTML.","key$":"body"},"created_time":{"type":"integer","description":"When the note was created.","key$":"created_time"},"updated_time":{"type":"integer","description":"When the note was last updated.","key$":"updated_time"},"is_conflict":{"type":"integer","description":"Tells whether the note is a conflict or not.","key$":"is_conflict"},"latitude":{"type":"number","key$":"latitude"},"longitude":{"type":"number","key$":"longitude"},"altitude":{"type":"number","key$":"altitude"},"author":{"type":"string","key$":"author"},"source_url":{"type":"string","description":"The full URL where the note comes from.","key$":"source_url"},"is_todo":{"type":"integer","description":"Tells whether this note is a to-do or not.","key$":"is_todo"},"todo_due":{"type":"integer","description":"When the to-do is due.","key$":"todo_due"},"todo_completed":{"type":"integer","description":"When the to-do was completed.","key$":"todo_completed"},"markup_language":{"type":"integer","description":"1 for Markdown, 2 for HTML.","key$":"markup_language"},"user_created_time":{"type":"integer","description":"When the note was created. May differ from created_time as the user can set it.","key$":"user_created_time"},"user_updated_time":{"type":"integer","description":"When the note was last updated. May differ from updated_time as the user can set it.","key$":"user_updated_time"}},"x-ref":"#/components/schemas/Note"}}}},"parameters":[{"name":"id","in":"path","required":true,"schema":{"type":"string"},"description":"The item ID.","x-ref":"#/components/parameters/id","index$":0}]}}, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? {"note.create.0":"GET-only live run: needs POST /notes","note.update.2":"GET-only live run: needs PUT /notes/{id}","note.remove.4":"GET-only live run: needs DELETE /notes/{id}","note.list.5":"GET-only live run: checks a removal this run does not make"} : {})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const note_ref01_ent = client.Note()
    let note_ref01_data = setup.data.new.note['note_ref01']

    note_ref01_data = (await note_ref01_ent.create(note_ref01_data)).data()
    assert(null != note_ref01_data.id)


    // LIST
    const note_ref01_match: any = {}

    const note_ref01_list = (await note_ref01_ent.list(note_ref01_match)).map((e: any) => e.data())

    assert(!isempty(select(note_ref01_list, { id: note_ref01_data.id })))


    // UPDATE
    const note_ref01_data_up0: any = {}
    note_ref01_data_up0.id = note_ref01_data.id

    const note_ref01_markdef_up0 = { name: 'author', value: 'Mark01-note_ref01_' + setup.now }
    ;(note_ref01_data_up0 as any)[note_ref01_markdef_up0.name] = note_ref01_markdef_up0.value

    const note_ref01_resdata_up0 = (await note_ref01_ent.update(note_ref01_data_up0)).data()
    assert(note_ref01_resdata_up0.id === note_ref01_data_up0.id)

    assert((note_ref01_resdata_up0 as any)[note_ref01_markdef_up0.name] === note_ref01_markdef_up0.value)


    // LOAD
    const note_ref01_match_dt0: any = {}
    note_ref01_match_dt0.id = note_ref01_data.id
    const note_ref01_data_dt0 = (await note_ref01_ent.load(note_ref01_match_dt0)).data()
    assert(note_ref01_data_dt0.id === note_ref01_data.id)


    // REMOVE
    const note_ref01_match_rm0: any = { id: note_ref01_data.id }
    await note_ref01_ent.remove(note_ref01_match_rm0)
  

    // LIST
    const note_ref01_match_rt0: any = {}

    const note_ref01_list_rt0 = (await note_ref01_ent.list(note_ref01_match_rt0)).map((e: any) => e.data())

    assert(isempty(select(note_ref01_list_rt0, { id: note_ref01_data.id })))


  })
})



// main.kit.test.live.strict is true (the default is true): a live
// request that fails, or a live test missing an input it needs,
// fails the test.
// An account with no record for a test to read skips it either way.
const LIVE_STRICT = true

function basicSetup(extra?: any) {
  // TODO: fix test def options
  const options: any = {} // null

  // TODO: needs test utility to resolve path
  const entityDataFile =
    Path.resolve(__dirname, 
      '../../../../.sdk/test/entity/note/NoteTestData.json')

  // TODO: file ready util needed?
  const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8')

  // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
  const entityData = JSON.parse(entityDataSource)

  options.entity = entityData.existing

  let client = JoplinSDK.test(options, extra)
  const struct = client.utility().struct
  const merge = struct.merge
  const transform = struct.transform

  let idmap = transform(
    ['note01','note02','note03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'JOPLIN_TEST_NOTE_ENTID': idmap,
    'JOPLIN_TEST_LIVE': 'FALSE',
    'JOPLIN_TEST_EXPLAIN': 'FALSE',
    'JOPLIN_APIKEY': '',
  })

  idmap = env['JOPLIN_TEST_NOTE_ENTID']

  const live = 'TRUE' === env.JOPLIN_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['JOPLIN_TEST_NOTE_ENTID']
    idmap = rawIds && rawIds.trim() ? JSON.parse(rawIds) : {}
    if (!idmap || Array.isArray(idmap) || typeof idmap !== 'object') {
      throw new Error('Live ENTID must be a JSON object')
    }
    client = new JoplinSDK(merge([
      // FIRST, so the generated fields below win: sdk-test-control.json's
      // test.client.options adds to the live client, it does not redirect it.
      liveClientOptions(),
      {
        apikey: env.JOPLIN_APIKEY,
      },
      // 'extra || {}', not a bare 'extra': struct.merge returns UNDEFINED when the
      // last entry is undefined, and basicSetup is normally called with no
      // argument at all - so a bare 'extra' silently discarded the apikey
      // and server values above and handed the SDK undefined. Harmless
      // while there was nothing in that object; not harmless now.
      extra || {},
      { system: { fetch: transport.fetch } }
    ]))
  }

  const setup = {
    idmap,
    env,
    options,
    client,
    struct,
    data: entityData,
    explain: 'TRUE' === env.JOPLIN_TEST_EXPLAIN,
    live,
    transport,
    now: Date.now(),
  }

  return setup
}
  
