ANDROIDGRADLE_TARGET_PATH="$PWD/android/app/build.gradle"

func() {
  versionCode="1"
  versionName="1.0.0"

  if [ "$#" -lt 2 ]; then
    versionCode="1"
    versionName="1.0.0"
  else
    versionCode=${1}
    versionName=${2}

  echo ${versionCode}
  echo ${versionName}
  
  sed -i '' "s/versionCode [0-9]*/versionCode $versionCode/" $PWD/android/app/build.gradle
  sed -i '' "s/versionName \"[^\"]*\"/versionName \"$versionName\"/" $PWD/android/app/build.gradle

  fi
}
func $*