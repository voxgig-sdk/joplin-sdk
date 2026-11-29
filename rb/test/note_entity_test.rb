# Note entity test

require "minitest/autorun"
require "json"
require_relative "../Joplin_sdk"
require_relative "runner"

class Joplin::NoteEntityTest < Minitest::Test
  # main.kit.test.live.strict is true (the default is true): a live
  # request that fails, or a live test missing an input it needs,
  # fails the test.
  # An account with no record for a test to read skips it either way.
  LIVE_STRICT = true

  def test_create_instance
    testsdk = JoplinSDK.test(nil, nil)
    ent = testsdk.Note(nil)
    assert !ent.nil?
  end

  def test_list_entities
    seed = {
      "entity" => {
        "note" => {
          "l1" => { "id" => "l1" },
          "l2" => { "id" => "l2" },
        },
      },
    }
    items = JoplinSDK.test(seed, nil).Note(nil).list(nil, nil)
    # list resolves to one entity per record; data_get reads the record.
    assert_equal 2, items.length
    items.each do |item|
      assert item.respond_to?(:data_get)
      assert item.data_get.is_a?(Hash)
    end
  end

  # The entity stream(action, ...) method runs the op pipeline and
  # returns an Enumerator over result items. With the streaming feature active
  # it yields the feature's incremental output; otherwise it falls back to the
  # materialised list so stream always yields.
  def test_stream
    seed = {
      "entity" => {
        "note" => {
          "s1" => { "id" => "s1" },
          "s2" => { "id" => "s2" },
          "s3" => { "id" => "s3" },
        },
      },
    }

    # Fallback: streaming inactive -> yields the materialised list items.
    base = JoplinSDK.test(seed, nil)
    seen = base.Note(nil).stream("list", nil, nil).to_a
    assert_equal 3, seen.length

    # Inbound: streaming active -> yields each item from the feature.
    cfg = JoplinConfig.shared_config
    if cfg["feature"].is_a?(Hash) && cfg["feature"].key?("streaming")
      sdk = JoplinSDK.test(seed, { "feature" => { "streaming" => { "active" => true } } })
      got = []
      sdk.Note(nil).stream("list", nil, nil).each do |item|
        if item.is_a?(Array)
          got.concat(item)
        else
          got << item
        end
      end
      assert_equal 3, got.length
    end
  end

  class FailHook < JoplinBaseFeature
    attr_reader :unexpected

    def initialize
      super()
      @name = "failhook"
      @unexpected = 0
    end

    def PreSpec(ctx)
      raise "note hook failed"
    end

    def PreUnexpected(ctx)
      @unexpected += 1
    end
  end

  def test_stream_error
    offline = { "net" => { "offline" => true } }
    err = assert_raises(StandardError) do
      JoplinSDK.test(offline, nil).Note(nil).stream("list", nil, nil).to_a
    end
    assert_match(/offline/, err.message)

    JoplinSDK.test(offline, nil).Note(nil)
      .stream("list", nil, { "ctrl" => { "throw" => false } }).to_a

    cfg = JoplinConfig.shared_config
    if cfg["feature"].is_a?(Hash) && cfg["feature"].key?("rbac")
      denied = JoplinSDK.test(nil, { "feature" => { "rbac" => { "active" => true, "deny" => true } } })
      err = assert_raises(StandardError) do
        denied.Note(nil).stream("list", nil, nil).to_a
      end
      assert_equal "rbac_denied", err.code
    end
  end

  def test_stream_ctrl
    explain = {}
    ctrl = { "explain" => explain }
    JoplinSDK.test(nil, nil).Note(nil).stream("list", nil, { "ctrl" => ctrl }).to_a
    assert_equal ["explain"], ctrl.keys
    assert_same explain, ctrl["explain"]
    refute_empty explain
  end

  def test_unexpected
    hook = FailHook.new
    client = JoplinSDK.new({ "feature" => { "test" => { "active" => true } }, "extend" => [hook] })

    err = assert_raises(StandardError) do
      client.Note(nil).list(nil, nil)
    end
    assert_match(/hook failed/, err.message)
    assert_operator hook.unexpected, :>, 0

    fired = hook.unexpected
    assert_nil client.Note(nil).list(nil, { "throw" => false })
    assert_operator hook.unexpected, :>, fired
  end

  def test_validate_list_response
    cfg = JoplinConfig.shared_config
    unless cfg["feature"].is_a?(Hash) && cfg["feature"].key?("validate")
      skip("feature not present in this SDK: validate")
    end
    opts = { "feature" => { "validate" => { "active" => true, "request" => false, "response" => true } } }
    listed = JoplinSDK.test({ "entity" => { "note" => { "v1" => {  } } } }, opts).Note(nil).list(nil, nil)
    assert_equal ["v1"], listed.map { |ent| ent.data_get["id"] }
    err = assert_raises(StandardError) do
      JoplinSDK.test({ "entity" => { "note" => { "v1" => { "altitude" => "x" } } } }, opts).Note(nil).list(nil, nil)
    end
    assert_equal "validate_failed", err.code
  end

  def test_validate
    cfg = JoplinConfig.shared_config
    unless cfg["feature"].is_a?(Hash) && cfg["feature"].key?("validate")
      skip("feature not present in this SDK: validate")
    end
    client = JoplinSDK.test(nil, { "feature" => { "validate" => { "active" => true } } })
    err = assert_raises(StandardError) do
      client.Note(nil).list({ "field" => 1 }, nil)
    end
    assert_equal "validate_failed", err.code
  end

  def test_basic_flow
    setup = note_basic_setup(nil)
    # Per-op sdk-test-control.json skip.
    _live = setup[:live] || false
    ["create", "list", "update", "load", "remove"].each do |_op|
      _should_skip, _reason = Runner.is_control_skipped("entityOp", "note." + _op, _live ? "live" : "unit")
      if _should_skip
        skip(_reason || "skipped via sdk-test-control.json")
        return
      end
    end
    if setup[:live] && ENV["VOXGIG_GETONLY_GUARD"] == "TRUE"
      puts "LIVE STEP {\"id\":\"note.create.0\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /notes\"}"
      puts "LIVE STEP {\"id\":\"note.update.2\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs PUT /notes/{id}\"}"
      puts "LIVE STEP {\"id\":\"note.remove.4\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs DELETE /notes/{id}\"}"
      puts "LIVE STEP {\"id\":\"note.list.5\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: checks a removal this run does not make\"}"
    client = setup[:client]
    if setup[:live]
      _live_id = setup[:synthetic_only] ? nil : setup[:idmap]["note01"]
      Runner.live_pace
      Runner.live_existing(setup, LIVE_STRICT, "note", "id", _live_id) do
        client.Note(nil).list({}, nil)
      end
    end

    # Bootstrap entity data from existing test data.
    note_ref01_data_raw = Vs.items(Helpers.to_map(
      Vs.getpath(setup[:data], "existing.note")))
    note_ref01_data = nil
    if note_ref01_data_raw.length > 0
      note_ref01_data = Helpers.to_map(note_ref01_data_raw[0][1])
    end

    Runner.live_pace if setup[:live]
    # LIST
    note_ref01_ent = client.Note(nil)
    note_ref01_match = {}

    note_ref01_list_result = note_ref01_ent.list(note_ref01_match, nil)
    assert note_ref01_list_result.is_a?(Array)

    Runner.live_pace if setup[:live]
    # LOAD
    note_ref01_match_dt0 = {
      "id" => note_ref01_data["id"],
    }
    note_ref01_data_dt0_loaded = note_ref01_ent.load(note_ref01_match_dt0, nil)
    note_ref01_data_dt0_load_result = Helpers.to_map(note_ref01_data_dt0_loaded.respond_to?(:data_get) ? note_ref01_data_dt0_loaded.data_get : note_ref01_data_dt0_loaded)
    assert !note_ref01_data_dt0_load_result.nil?
    assert Runner.live_same_id(note_ref01_data_dt0_load_result["id"], note_ref01_data["id"])

      return
    end

    client = setup[:client]

    Runner.live_pace if setup[:live]
    # CREATE
    note_ref01_ent = client.Note(nil)
    note_ref01_data = Helpers.to_map(Vs.getprop(
      Vs.getpath(setup[:data], "new.note"), "note_ref01"))

    note_ref01_data_result = note_ref01_ent.create(note_ref01_data, nil)
    note_ref01_data = Helpers.to_map(note_ref01_data_result.respond_to?(:data_get) ? note_ref01_data_result.data_get : note_ref01_data_result)
    assert !note_ref01_data.nil?
    assert !note_ref01_data["id"].nil?

    Runner.live_pace if setup[:live]
    # LIST
    note_ref01_match = {}

    note_ref01_list_result = note_ref01_ent.list(note_ref01_match, nil)
    assert note_ref01_list_result.is_a?(Array)

    found_item = Vs.select(
      Runner.entity_list_to_data(note_ref01_list_result),
      { "id" => note_ref01_data["id"] })
    assert !Vs.isempty(found_item)

    Runner.live_pace if setup[:live]
    # UPDATE
    note_ref01_data_up0_up = {
      "id" => note_ref01_data["id"],
    }

    note_ref01_markdef_up0_name = "author"
    note_ref01_markdef_up0_value = "Mark01-note_ref01_#{setup[:now]}"
    note_ref01_data_up0_up[note_ref01_markdef_up0_name] = note_ref01_markdef_up0_value

    note_ref01_resdata_up0_result = note_ref01_ent.update(note_ref01_data_up0_up, nil)
    note_ref01_resdata_up0 = Helpers.to_map(note_ref01_resdata_up0_result.respond_to?(:data_get) ? note_ref01_resdata_up0_result.data_get : note_ref01_resdata_up0_result)
    assert !note_ref01_resdata_up0.nil?
    assert Runner.live_same_id(note_ref01_resdata_up0["id"], note_ref01_data_up0_up["id"])
    assert_equal note_ref01_resdata_up0[note_ref01_markdef_up0_name], note_ref01_markdef_up0_value

    Runner.live_pace if setup[:live]
    # LOAD
    note_ref01_match_dt0 = {
      "id" => note_ref01_data["id"],
    }
    note_ref01_data_dt0_loaded = note_ref01_ent.load(note_ref01_match_dt0, nil)
    note_ref01_data_dt0_load_result = Helpers.to_map(note_ref01_data_dt0_loaded.respond_to?(:data_get) ? note_ref01_data_dt0_loaded.data_get : note_ref01_data_dt0_loaded)
    assert !note_ref01_data_dt0_load_result.nil?
    assert Runner.live_same_id(note_ref01_data_dt0_load_result["id"], note_ref01_data["id"])

    Runner.live_pace if setup[:live]
    # REMOVE
    note_ref01_match_rm0 = {
      "id" => note_ref01_data["id"],
    }
    note_ref01_ent.remove(note_ref01_match_rm0, nil)

    Runner.live_pace if setup[:live]
    # LIST
    note_ref01_match_rt0 = {}

    note_ref01_list_rt0_result = note_ref01_ent.list(note_ref01_match_rt0, nil)
    assert note_ref01_list_rt0_result.is_a?(Array)

    not_found_item = Vs.select(
      Runner.entity_list_to_data(note_ref01_list_rt0_result),
      { "id" => note_ref01_data["id"] })
    assert Vs.isempty(not_found_item)

  end
end

def note_basic_setup(extra)
  Runner.load_env_local

  entity_data_file = File.join(__dir__, "..", "..", ".sdk", "test", "entity", "note", "NoteTestData.json")
  entity_data_source = File.read(entity_data_file, encoding: "UTF-8")
  entity_data = JSON.parse(entity_data_source)

  options = {}
  options["entity"] = entity_data["existing"]

  client = JoplinSDK.test(options, extra)

  # Generate idmap via transform.
  idmap = Vs.transform(
    ["note01", "note02", "note03"],
    {
      "`$PACK`" => ["", {
        "`$KEY`" => "`$COPY`",
        "`$VAL`" => ["`$FORMAT`", "upper", "`$COPY`"],
      }],
    }
  )

  # Whether *_ENTID supplied the idmap, read before env_override consumes
  # it: without it, the ids a live flow binds are the fixture's synthetic ones.
  entid_env_raw = ENV["JOPLIN_TEST_NOTE_ENTID"]
  idmap_overridden = !entid_env_raw.nil? && entid_env_raw.strip.start_with?("{")

  env = Runner.env_override({
    "JOPLIN_TEST_NOTE_ENTID" => idmap,
    "JOPLIN_TEST_LIVE" => "FALSE",
    "JOPLIN_TEST_EXPLAIN" => "FALSE",
    "JOPLIN_APIKEY" => "",
  })

  idmap_resolved = Helpers.to_map(
    env["JOPLIN_TEST_NOTE_ENTID"])
  if idmap_resolved.nil?
    idmap_resolved = Helpers.to_map(idmap)
  end

  if env["JOPLIN_TEST_LIVE"] == "TRUE"
    merged_opts = Vs.merge([
      # FIRST, so the generated fields below win: sdk-test-control.json's
      # test.client.options adds to the live client, it does not redirect it.
      Runner.live_client_options,
      {
        "apikey" => env["JOPLIN_APIKEY"],
      },
      extra || {},
    ])
    client = JoplinSDK.new(Helpers.to_map(merged_opts))
  end

  live = env["JOPLIN_TEST_LIVE"] == "TRUE"
  {
    client: client,
    data: entity_data,
    idmap: idmap_resolved,
    env: env,
    explain: env["JOPLIN_TEST_EXPLAIN"] == "TRUE",
    live: live,
    synthetic_only: live && !idmap_overridden,
    now: (Time.now.to_f * 1000).to_i,
  }
end
