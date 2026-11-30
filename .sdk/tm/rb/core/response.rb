# Joplin SDK response

require_relative '../utility/struct/voxgig_struct'

class JoplinResponse
  attr_accessor :status, :status_text, :headers, :json_func, :body, :err, :unreadable

  def initialize(resmap = {})
    resmap ||= {}
    s = JoplinStruct.getprop(resmap, "status")
    @status = s.is_a?(Numeric) ? s.to_i : -1
    st = JoplinStruct.getprop(resmap, "statusText")
    @status_text = st.is_a?(String) ? st : ""
    @headers = JoplinStruct.getprop(resmap, "headers")
    jf = JoplinStruct.getprop(resmap, "json")
    @json_func = jf.is_a?(Proc) ? jf : nil
    @body = JoplinStruct.getprop(resmap, "body")
    @err = JoplinStruct.getprop(resmap, "err")
    # Set by a transport that could not read a non-blank body as JSON.
    @unreadable = true == JoplinStruct.getprop(resmap, "unreadable")
  end
end
