srcDir="$PWD/ixguard-output"
FILE="ixguard-yml/ixguard_internal_dist.yml"
OLD_LICENSE_PATH="/Users/ap11574/Desktop/FFIDO_Source_Code/f-fido-ionic-vue/DexGuard-9.8.4/license key/ixguard-license.txt"
NEW_LICENSE_PATH="$PWD/DexGuard-9.8.4/license key/ixguard-license.txt"

if [ ! -d "$srcDir" ]; then
  mkdir -p "$srcDir"
fi

sed -i '' "s|$OLD_LICENSE_PATH|$NEW_LICENSE_PATH|g" $FILE

Ixguard -config $FILE -o ixguard-output/appix.ipa ixguard-yml/App.ipa

# 還原
sed -i '' "s|$NEW_LICENSE_PATH|$OLD_LICENSE_PATH|g" $FILE