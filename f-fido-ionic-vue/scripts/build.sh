func() {
  node scripts/build.js
  MODE=""
  if [ "$#" -lt 1 ]; then
      MODE="webcomm"
      ${1}
  else
      MODE=${1}
  fi
  source scripts/changeDeeplinkAndGoogleServices.sh $MODE
  source scripts/zim_script.sh $MODE
  source scripts/run_jsguard.sh

  npx cap sync
}
func $*