#!/usr/bin/env bash
set -Eeuo pipefail
cd "$(dirname "$0")"
runtime="$HOME/.var/app/com.jetbrains.IntelliJ-IDEA-Ultimate/cache/JetBrains/IntelliJIdea2026.3/acp-agents/.runtimes/node/24.22.1/bin"
if [[ -x "$runtime/node" ]]; then export PATH="$runtime:$PATH"; fi
export NEXT_TELEMETRY_DISABLED=1 NG_CLI_ANALYTICS=false
die(){ echo "Ошибка запуска — $*" >&2; exit 1; }
[[ $(node -v) == v24.* ]] || die 'нужна Node.js 24.x'
[[ -d node_modules ]] && npm ls --offline --depth=0 >/dev/null || die 'проверьте npm ls, при отсутствии пакетов выполните npm ci в projects'
lab=${1:-}
if [[ -z $lab ]]; then read -rp 'Номер ЛР 2–11 или 19 для задания React: ' lab; fi
lab=${lab#0}
case "$lab" in
  19) app=basis; port=4119 ;;
  2|3|4|5) port=$((4118+lab));;
  6) port=4125;;
  7) port=4128;;
  8|9|10) port=$((4121+lab));;
  11) port=4233;;
  *) die 'выберите 2–11 или 19';;
esac
if [[ $lab != 19 ]]; then dirs=(lr"$(printf '%02d' "$lab")"-*); app=${dirs[0]}; fi
[[ -f $app/package.json ]] || die "нет $app/package.json"
pids=()
cleanup(){
  trap - EXIT INT TERM
  for ((i=${#pids[@]}-1;i>=0;i--)); do
    kill -TERM -- "-${pids[i]}" 2>/dev/null || true
    wait "${pids[i]}" 2>/dev/null || true
  done
}
trap cleanup EXIT
trap 'exit 130' INT TERM
busy(){ (exec 3<>"/dev/tcp/127.0.0.1/$1") 2>/dev/null; }
free_port(){ if busy "$1"; then die "порт $1 занят"; fi; }
launch(){
  local target=$1
  shift
  setsid "$@" &
  local pid=$!
  pids+=("$pid")
  for ((j=0;j<180;j++)); do
    kill -0 "$pid" 2>/dev/null || die "процесс для порта $target остановлен"
    if busy "$target"; then echo "Порт $target готов"; return; fi
    sleep .5
  done
  die "нет ответа на порту $target"
}
free_port "$port"
if [[ $lab == 11 ]]; then free_port 4232; fi
if (( lab>=7 && lab<=11 )); then
  if ! busy 27017; then
    mongo=.local-data/mongodb/bin/mongod
    if [[ ! -x $mongo ]]; then mongo=$(command -v mongod) || die 'нужен локальный mongod'; fi
    mkdir -p .local-data/mongo
    launch 27017 "$mongo" --dbpath "$PWD/.local-data/mongo" --bind_ip 127.0.0.1 --port 27017 --logpath "$PWD/.local-data/mongo.log" --logappend
  fi
  node --input-type=module -e 'import m from "mongoose"; await m.connect("mongodb://127.0.0.1:27017",{serverSelectionTimeoutMS:3000}); await m.connection.db.admin().ping(); await m.disconnect()' || die 'MongoDB не отвечает'
  if (( lab<=9 )); then
    if [[ ! -e lr07-api/.env ]]; then cp lr07-api/.env.example lr07-api/.env; fi
    if (( lab!=7 )); then free_port 4128; fi
    launch 4128 npm run start -w lr07-api
  fi
fi
path=/
case "$lab" in
  2|3|4|5|19) launch "$port" npm run dev -w "$app" -- --port "$port";;
  7) path=/api/projects;;
  11)
    npm run seed -w "$app"
    launch 4232 npm run api -w "$app"
    [[ -s $app/dist/index.html ]] || npm run build -w "$app"
    launch "$port" npm run start -w "$app" -- --port "$port" --strictPort
    path=/dashboard;;
  *)
    [[ -s $app/.next/BUILD_ID ]] || npm run build -w "$app"
    opts=()
    if [[ $lab != 10 ]]; then opts=(-- -p "$port"); fi
    launch "$port" npm run start -w "$app" "${opts[@]}";;
esac
echo "$app — http://127.0.0.1:$port$path  (Ctrl+C для остановки)"
wait -n
