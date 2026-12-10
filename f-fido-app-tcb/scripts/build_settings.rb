# import the xcodeproj ruby gem
require "xcodeproj"

# 定義要被更改的 xcodeproj 路徑
project_path = File.join(File.dirname(__FILE__), "../ios/App/Pods/Pods.xcodeproj")

# 開啟 xcode app project
project = Xcodeproj::Project.open(project_path)

# 取得主要目標的 Build Settings
target = project.targets.first
build_settings = target.build_configurations.map(&:build_settings)

# 將 Strip Style 內容改為 Debugging Symbols
build_settings.each do |settings|
  settings["STRIP_STYLE"] = "debugging"
end

# 儲存
project.save