# import the xcodeproj ruby gem
require "xcodeproj"

# 定義要被更改的 xcodeproj 路徑
app_project_path = File.join(File.dirname(__FILE__), "../ios/App/App.xcodeproj")
pods_project_path = File.join(File.dirname(__FILE__), "../ios/App/Pods/Pods.xcodeproj")

def move_resources(project_path)
  # 開啟 xcode app project
  project = Xcodeproj::Project.open(project_path)

  # 取得主要目標的 Build Phases
  target = project.targets.first
  build_phases = target.build_phases

  # 將 Resources 移動到 Sources 前面
  resources_phase = build_phases.find { |phase| phase.display_name == "Resources" }
  sources_phase = build_phases.find { |phase| phase.display_name == "Sources" }
  if resources_phase && sources_phase
    build_phases.delete(resources_phase)
    index = build_phases.index(sources_phase)
    build_phases.insert(index, resources_phase)
  end

  # 儲存
  project.save
end

move_resources(app_project_path)
move_resources(pods_project_path)