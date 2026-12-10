# Exit when any command fails
set -e

# Keep track of the last executed command
trap 'last_command=$current_command; current_command=$BASH_COMMAND;' DEBUG

# Echo an error message before exiting
trap 'echo "\"${last_command}\" command filed with exit code $?.\n"' EXIT

# 定義函式來更新 host
updateHost() {
    local newHost="$1"
    if [ "$newHost" == "fido.tcb-test.com.tw" ]; then
        sed -i '' "s/android:host=\"[^\"]*\"/android:host=\"$newHost\"/g" $PWD/android/app/src/main/AndroidManifest.xml
        sed -i '' "s/applinks:[^\"]*/applinks:$newHost\?mode=developer\<\/string\>/g" $PWD/ios/App/App/App.entitlements
    else
        sed -i '' "s/android:host=\"[^\"]*\"/android:host=\"$newHost\"/g" $PWD/android/app/src/main/AndroidManifest.xml
        sed -i '' "s/applinks:[^\"]*/applinks:$newHost\<\/string\>/g" $PWD/ios/App/App/App.entitlements
    fi
}

SECTION_LINE="=============================================="
BUILD_CANCELED_MSG="\n$SECTION_LINE\nBuild was canceled...\n"

PS3="請選擇App的網域環境: "
BUILD_ENV_OPT=("Webcomm" "Sit" "Uat" "Prod" "取消")
echo ""
echo "$SECTION_LINE"
select opt in "${BUILD_ENV_OPT[@]}"; do
    case $opt in
    "Webcomm")
        BUILD_ENV="webcomm"
        # 替換 AndroidManifest.xml 和 App.entitlements 內的 Universal Link host
        updateHost "tcb.apps.oc.webcomm.com.tw"
        break
        ;;

    "Sit")
        BUILD_ENV="tcb.sit"
        # 替換 AndroidManifest.xml 和 App.entitlements 內的 Universal Link host
        updateHost "fido.tcb-test.com.tw"
        break
        ;;

    "Uat")
        BUILD_ENV="tcb.uat"
        # 替換 AndroidManifest.xml 和 App.entitlements 內的 Universal Link host
        updateHost "fido.tcb-test.com.tw"
        break
        ;;

    "Prod")
        BUILD_ENV="tcb.prod"
        # 替換 AndroidManifest.xml 和 App.entitlements 內的 Universal Link host
        updateHost "fido.tcb-bank.com.tw"
        break
        ;;

    "取消")
        echo $BUILD_CANCELED_MSG
        exit
        ;;

    *)
        echo "請輸入有效選項..."
        ;;
    esac
done

if [ ! -z "$BUILD_ENV" ]; then

    # Check Reinstall Node Modules
    if [ -d "$PWD/node_modules" ]; then
        echo ""
        echo "$SECTION_LINE"
        PS3="需要重裝 Node Modules? : "
        NODE_MODULES_REINSTALL_DECISION=("Y" "N")
        select opt in "${NODE_MODULES_REINSTALL_DECISION[@]}"; do
            case $opt in
            "Y")
                NODE_MODULES_REINSTALL_DECISION="y"
                break
                ;;

            "N")
                NODE_MODULES_REINSTALL_DECISION="n"
                break
                ;;

            *)
                echo "請輸入有效選項..."
                ;;
            esac
        done

    else
        echo ""
        echo "$SECTION_LINE"
        echo "Start to install Node Modules..."
        # make nvm available
        source $HOME/.nvm/nvm.sh
        nvm use 14
        # Install node modules
        npm install
    fi

    # Do reinstall if the decision is yes
    if [ "$NODE_MODULES_REINSTALL_DECISION" = "y" ]; then
        echo ""
        echo "$SECTION_LINE"
        echo "Start to clean Node Modules..."
        npm run clean-node-modules
        echo "Start to install Node Modules..."
        # make nvm available
        source $HOME/.nvm/nvm.sh
        nvm use 14
        # Install node modules
        npm install
    fi

    echo ""
    echo "$SECTION_LINE"
    echo "Start to build..."
    echo "  ENV is $BUILD_ENV"
    echo ""

    # clean android build folder
    npm run clean-android-build
    # npm run build
    npm run build-$BUILD_ENV
    # sync in platforms
    npx cap sync

    echo "Build complete..."
else
    echo $BUILD_CANCELED_MSG
fi
