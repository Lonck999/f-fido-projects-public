# import the xcodeproj ruby gem
require "xcodeproj"

# 定義要被更改的 xcodeproj 路徑
project_path = File.join(File.dirname(__FILE__), "../ios/App/Pods/Pods.xcodeproj")

# 開啟 xcode project
project = Xcodeproj::Project.open(project_path)

# 定義 group 以及設定
group = project.main_group.find_subpath(File.join("GuardSpec_pod"), true)
group.set_source_tree("<group>")
group.set_path("./GuardSpec_pod")

# 新增引用
def addFilesToGroup(aGroup)
  Dir.foreach(aGroup.real_path) do |entry|
      filePath = File.join(aGroup.real_path, entry)
      # 過濾目錄和.DS_Store文件
      if entry != ".DS_Store" && entry != "." && entry != ".." then
        # 向group中增加文件引用
        fileReference = aGroup.new_reference(filePath)
      end
  end
end

addFilesToGroup(group)

# 儲存
project.save