# CORDOVA_PATH="$PWD/src-cordova"
ANDROID_PATH="$PWD/android"

# 日期
DATE="$(date +%Y%m%d%H%M)"
DATE_FORMAT="$(date +%Y-%m-%d\ %H:%M)"

func() {
    MODE=""
    if [ "$#" -lt 1 ]; then
        MODE="webcomm"
    else
        MODE=${1}
    fi
    echo "MODE = ${MODE}" 
    # mega.sit mega.uat mega webcomm
    npm run build-${MODE}
    npx cap sync
    # 先檢查gradle版本
    version=$(gradle -v | grep Gradle | awk -F '[ ,]' '{print $2}' | awk -F '[.,]' '{print $1}')
    # 大於4版才須替換 (5.1.1版起) 到 對應的gradle plugin 版本
    checkVersion=4
    if [ ${version} -gt ${checkVersion} ] ; then
        if grep -q com.android.tools.build:gradle:3.3.0 ${ANDROID_PATH}/build.gradle ; then
            sed -i -- '31c\
            classpath '"'"com.android.tools.build:gradle:3.4.0"'"'
            ' ${ANDROID_PATH}/build.gradle
            echo "update gradle plugin version to 3.4.0"
        else
            echo "already update gradle plugin version to 3.4.0"
        fi
    else
        echo "no need to update gradle plugin version"
    fi

    # 以下 在android資料夾操作
    cd $ANDROID_PATH
    # 新增local.properties 並設定sdk.dir = /Users/wayne/Library/Android/sdk
    touch local.properties 
    echo "sdk.dir = /Users/${USER}/Library/Android/sdk" > local.properties 
    # 建gradle包版環境
    gradle wrapper
    # gradlew包版
    # release
    ./gradlew assembleRelease
    # debug
    # ./gradlew assembleDebug

    # 確認apk是否存在
    if ! find ${ANDROID_PATH}/app/build/outputs/apk/release/app-release.apk ; then
        echo "app-debug.apk doesn't exist"
    else
        # 確認成功
        echo 'apk outputs success'
    fi

}

func $*