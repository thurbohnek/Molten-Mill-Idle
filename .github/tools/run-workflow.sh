# Runs a workflow and prints its ::notice:: lines. sh .github/tools/run-workflow.sh <repo> <workflow.yml> [-f "inputs[x]=y"]
R=$1;W=$2;shift 2; b=$(gh api "repos/$R/actions/workflows/$W/runs?per_page=1" --jq '.workflow_runs[0].id'); gh api -X POST repos/$R/actions/workflows/$W/dispatches -f ref=main "$@"
for i in $(seq 1 25); do sleep 8; set -- $(gh api "repos/$R/actions/workflows/$W/runs?per_page=1" --jq '.workflow_runs[0]|(.id|tostring)+" "+.status'); [ "$1" != "$b" ] && [ "$2" = completed ] && break; done
echo "== $R $W"; for j in $(gh api repos/$R/actions/runs/$1/jobs --jq '.jobs[].id'); do gh api repos/$R/actions/jobs/$j/logs | grep -E "##\[(notice|error)" | cut -c30-1700; done
