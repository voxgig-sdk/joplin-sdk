# Folder entity test

require "minitest/autorun"
require "json"
require_relative "../Joplin_sdk"
require_relative "runner"

class Joplin::FolderEntityTest < Minitest::Test
  # main.kit.test.live.strict is true (the default is true): a live
  # request that fails, or a live test missing an input it needs,
  # fails the test.
  # An account with no record for a test to read skips it either way.
  LIVE_STRICT = true

  def test_create_instance
    testsdk = JoplinSDK.test(nil, nil)
    ent = testsdk.Folder(nil)
    assert !ent.nil?
  end

  def test_list_entities
    seed = {
      "entity" => {
        "folder" => {
          "l1" => { "id" => "l1" },
          "l2" => { "id" => "l2" },
        },
      },
    }
    items = JoplinSDK.test(seed, nil).Folder(nil).list(nil, nil)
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
        "folder" => {
          "s1" => { "id" => "s1" },
          "s2" => { "id" => "s2" },
          "s3" => { "id" => "s3" },
        },
      },
    }

    # Fallback: streaming inactive -> yields the materialised list items.
    base = JoplinSDK.test(seed, nil)
    seen = base.Folder(nil).stream("list", nil, nil).to_a
    assert_equal 3, seen.length

    # Inbound: streaming active -> yields each item from the feature.
    cfg = JoplinConfig.shared_config
    if cfg["feature"].is_a?(Hash) && cfg["feature"].key?("streaming")
      sdk = JoplinSDK.test(seed, { "feature" => { "streaming" => { "active" => true } } })
      got = []
      sdk.Folder(nil).stream("list", nil, nil).each do |item|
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
      raise "folder hook failed"
    end

    def PreUnexpected(ctx)
      @unexpected += 1
    end
  end

  def test_stream_error
    offline = { "net" => { "offline" => true } }
    err = assert_raises(StandardError) do
      JoplinSDK.test(offline, nil).Folder(nil).stream("list", nil, nil).to_a
    end
    assert_match(/offline/, err.message)

    JoplinSDK.test(offline, nil).Folder(nil)
      .stream("list", nil, { "ctrl" => { "throw" => false } }).to_a

    cfg = JoplinConfig.shared_config
    if cfg["feature"].is_a?(Hash) && cfg["feature"].key?("rbac")
      denied = JoplinSDK.test(nil, { "feature" => { "rbac" => { "active" => true, "deny" => true } } })
      err = assert_raises(StandardError) do
        denied.Folder(nil).stream("list", nil, nil).to_a
      end
      assert_equal "rbac_denied", err.code
    end
  end

  def test_stream_ctrl
    explain = {}
    ctrl = { "explain" => explain }
    JoplinSDK.test(nil, nil).Folder(nil).stream("list", nil, { "ctrl" => ctrl }).to_a
    assert_equal ["explain"], ctrl.keys
    assert_same explain, ctrl["explain"]
    refute_empty explain
  end

  def test_unexpected
    hook = FailHook.new
    client = JoplinSDK.new({ "feature" => { "test" => { "active" => true } }, "extend" => [hook] })

    err = assert_raises(StandardError) do
      client.Folder(nil).list(nil, nil)
    end
    assert_match(/hook failed/, err.message)
    assert_operator hook.unexpected, :>, 0

    fired = hook.unexpected
    assert_nil client.Folder(nil).list(nil, { "throw" => false })
    assert_operator hook.unexpected, :>, fired
  end

  def test_validate_list_response
    cfg = JoplinConfig.shared_config
    unless cfg["feature"].is_a?(Hash) && cfg["feature"].key?("validate")
      skip("feature not present in this SDK: validate")
    end
    opts = { "feature" => { "validate" => { "active" => true, "request" => false, "response" => true } } }
    listed = JoplinSDK.test({ "entity" => { "folder" => { "v1" => {  } } } }, opts).Folder(nil).list(nil, nil)
    assert_equal ["v1"], listed.map { |ent| ent.data_get["id"] }
    err = assert_raises(StandardError) do
      JoplinSDK.test({ "entity" => { "folder" => { "v1" => { "created_time" => "x" } } } }, opts).Folder(nil).list(nil, nil)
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
      client.Folder(nil).list({ "field" => 1 }, nil)
    end
    assert_equal "validate_failed", err.code
  end

  def test_basic_flow
    setup = folder_basic_setup(nil)
    # Per-op sdk-test-control.json skip.
    _live = setup[:live] || false
    ["create", "list", "update", "load", "remove"].each do |_op|
      _should_skip, _reason = Runner.is_control_skipped("entityOp", "folder." + _op, _live ? "live" : "unit")
      if _should_skip
        skip(_reason || "skipped via sdk-test-control.json")
        return
      end
    end
    if setup[:live] && ENV["VOXGIG_GETONLY_GUARD"] == "TRUE"
      puts "LIVE STEP {\"id\":\"folder.create.0\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs POST /folders\"}"
      puts "LIVE STEP {\"id\":\"folder.update.2\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs PUT /folders/{id}\"}"
      puts "LIVE STEP {\"id\":\"folder.remove.4\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: needs DELETE /folders/{id}\"}"
      puts "LIVE STEP {\"id\":\"folder.list.5\",\"state\":\"excluded\",\"attempted\":false,\"reason\":\"GET-only live run: checks a removal this run does not make\"}"
    client = setup[:client]
    if setup[:live]
      _live_id = setup[:synthetic_only] ? nil : setup[:idmap]["folder01"]
      Runner.live_pace
      Runner.live_existing(setup, LIVE_STRICT, "folder", "id", _live_id) do
        client.Folder(nil).list({}, nil)
      end
    end

    # Bootstrap entity data from existing test data.
    folder_ref01_data_raw = Vs.items(Helpers.to_map(
      Vs.getpath(setup[:data], "existing.folder")))
    folder_ref01_data = nil
    if folder_ref01_data_raw.length > 0
      folder_ref01_data = Helpers.to_map(folder_ref01_data_raw[0][1])
    end

    Runner.live_pace if setup[:live]
    # LIST
    folder_ref01_ent = client.Folder(nil)
    folder_ref01_match = {}

    folder_ref01_list_result = folder_ref01_ent.list(folder_ref01_match, nil)
    assert folder_ref01_list_result.is_a?(Array)

    Runner.live_pace if setup[:live]
    # LOAD
    folder_ref01_match_dt0 = {
      "id" => folder_ref01_data["id"],
    }
    folder_ref01_data_dt0_loaded = folder_ref01_ent.load(folder_ref01_match_dt0, nil)
    folder_ref01_data_dt0_load_result = Helpers.to_map(folder_ref01_data_dt0_loaded.respond_to?(:data_get) ? folder_ref01_data_dt0_loaded.data_get : folder_ref01_data_dt0_loaded)
    assert !folder_ref01_data_dt0_load_result.nil?
    assert Runner.live_same_id(folder_ref01_data_dt0_load_result["id"], folder_ref01_data["id"])

      return
    end

    client = setup[:client]

    Runner.live_pace if setup[:live]
    # CREATE
    folder_ref01_ent = client.Folder(nil)
    folder_ref01_data = Helpers.to_map(Vs.getprop(
      Vs.getpath(setup[:data], "new.folder"), "folder_ref01"))

    folder_ref01_data_result = folder_ref01_ent.create(folder_ref01_data, nil)
    folder_ref01_data = Helpers.to_map(folder_ref01_data_result.respond_to?(:data_get) ? folder_ref01_data_result.data_get : folder_ref01_data_result)
    assert !folder_ref01_data.nil?
    assert !folder_ref01_data["id"].nil?

    Runner.live_pace if setup[:live]
    # LIST
    folder_ref01_match = {}

    folder_ref01_list_result = folder_ref01_ent.list(folder_ref01_match, nil)
    assert folder_ref01_list_result.is_a?(Array)

    found_item = Vs.select(
      Runner.entity_list_to_data(folder_ref01_list_result),
      { "id" => folder_ref01_data["id"] })
    assert !Vs.isempty(found_item)

    Runner.live_pace if setup[:live]
    # UPDATE
    folder_ref01_data_up0_up = {
      "id" => folder_ref01_data["id"],
    }

    folder_ref01_markdef_up0_name = "parent_id"
    folder_ref01_markdef_up0_value = "Mark01-folder_ref01_#{setup[:now]}"
    folder_ref01_data_up0_up[folder_ref01_markdef_up0_name] = folder_ref01_markdef_up0_value

    folder_ref01_resdata_up0_result = folder_ref01_ent.update(folder_ref01_data_up0_up, nil)
    folder_ref01_resdata_up0 = Helpers.to_map(folder_ref01_resdata_up0_result.respond_to?(:data_get) ? folder_ref01_resdata_up0_result.data_get : folder_ref01_resdata_up0_result)
    assert !folder_ref01_resdata_up0.nil?
    assert Runner.live_same_id(folder_ref01_resdata_up0["id"], folder_ref01_data_up0_up["id"])
    assert_equal folder_ref01_resdata_up0[folder_ref01_markdef_up0_name], folder_ref01_markdef_up0_value

    Runner.live_pace if setup[:live]
    # LOAD
    folder_ref01_match_dt0 = {
      "id" => folder_ref01_data["id"],
    }
    folder_ref01_data_dt0_loaded = folder_ref01_ent.load(folder_ref01_match_dt0, nil)
    folder_ref01_data_dt0_load_result = Helpers.to_map(folder_ref01_data_dt0_loaded.respond_to?(:data_get) ? folder_ref01_data_dt0_loaded.data_get : folder_ref01_data_dt0_loaded)
    assert !folder_ref01_data_dt0_load_result.nil?
    assert Runner.live_same_id(folder_ref01_data_dt0_load_result["id"], folder_ref01_data["id"])

    Runner.live_pace if setup[:live]
    # REMOVE
    folder_ref01_match_rm0 = {
      "id" => folder_ref01_data["id"],
    }
    folder_ref01_ent.remove(folder_ref01_match_rm0, nil)

    Runner.live_pace if setup[:live]
    # LIST
    folder_ref01_match_rt0 = {}

    folder_ref01_list_rt0_result = folder_ref01_ent.list(folder_ref01_match_rt0, nil)
    assert folder_ref01_list_rt0_result.is_a?(Array)

    not_found_item = Vs.select(
      Runner.entity_list_to_data(folder_ref01_list_rt0_result),
      { "id" => folder_ref01_data["id"] })
    assert Vs.isempty(not_found_item)

  end
end

def folder_basic_setup(extra)
  Runner.load_env_local

  entity_data_file = File.join(__dir__, "..", "..", ".sdk", "test", "entity", "folder", "FolderTestData.json")
  entity_data_source = File.read(entity_data_file, encoding: "UTF-8")
  entity_data = JSON.parse(entity_data_source)

  options = {}
  options["entity"] = entity_data["existing"]

  client = JoplinSDK.test(options, extra)

  # Generate idmap via transform.
  idmap = Vs.transform(
    ["folder01", "folder02", "folder03"],
    {
      "`$PACK`" => ["", {
        "`$KEY`" => "`$COPY`",
        "`$VAL`" => ["`$FORMAT`", "upper", "`$COPY`"],
      }],
    }
  )

  # Whether *_ENTID supplied the idmap, read before env_override consumes
  # it: without it, the ids a live flow binds are the fixture's synthetic ones.
  entid_env_raw = ENV["JOPLIN_TEST_FOLDER_ENTID"]
  idmap_overridden = !entid_env_raw.nil? && entid_env_raw.strip.start_with?("{")

  env = Runner.env_override({
    "JOPLIN_TEST_FOLDER_ENTID" => idmap,
    "JOPLIN_TEST_LIVE" => "FALSE",
    "JOPLIN_TEST_EXPLAIN" => "FALSE",
    "JOPLIN_APIKEY" => "",
  })

  idmap_resolved = Helpers.to_map(
    env["JOPLIN_TEST_FOLDER_ENTID"])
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
