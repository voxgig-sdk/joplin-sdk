# Joplin SDK result

require_relative '../utility/struct/voxgig_struct'

class JoplinResult
  attr_accessor :ok, :status, :status_text, :headers, :body, :text, :err, :resdata, :resmatch,
                :paging, :streaming, :stream

  def initialize(resmap = {})
    resmap ||= {}
    @ok = JoplinStruct.getprop(resmap, "ok") == true
    s = JoplinStruct.getprop(resmap, "status")
    @status = s.is_a?(Numeric) ? s.to_i : -1
    st = JoplinStruct.getprop(resmap, "statusText")
    @status_text = st.is_a?(String) ? st : ""
    h = JoplinStruct.getprop(resmap, "headers")
    @headers = h.is_a?(Hash) ? h : {}
    @body = JoplinStruct.getprop(resmap, "body")
    # The body verbatim, where the transport read it as text.
    @text = JoplinStruct.getprop(resmap, "text")
    @err = JoplinStruct.getprop(resmap, "err")
    @resdata = JoplinStruct.getprop(resmap, "resdata")
    rm = JoplinStruct.getprop(resmap, "resmatch")
    @resmatch = rm.is_a?(Hash) ? rm : nil
  end
end
