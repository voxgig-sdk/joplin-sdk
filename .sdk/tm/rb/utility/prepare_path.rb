# Joplin SDK utility: prepare_path
require_relative 'struct/voxgig_struct'
module JoplinUtilities
  PreparePath = ->(ctx) {
    point = ctx.point
    parts = []
    if point
      p = JoplinStruct.getprop(point, "parts")
      parts = p if p.is_a?(Array)
    end
    JoplinStruct.join(parts, "/", true)
  }
end
