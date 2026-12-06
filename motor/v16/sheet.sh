# sheet.sh vid "t1,t2,..." out.jpg
v=$1; out=$3; args=""; n=0
for s in $(echo $2 | tr ',' ' '); do args="$args -i out/$v/st_$s.jpg"; n=$((n+1)); done
ffmpeg -y -loglevel error $args -filter_complex "$(for i in $(seq 0 $((n-1))); do printf "[$i]scale=360:640,drawtext=text='%s':x=10:y=10:fontsize=30:fontcolor=white:box=1:boxcolor=black[a$i];" $(echo $2 | cut -d, -f$((i+1))); done)$(for i in $(seq 0 $((n-1))); do printf "[a$i]"; done)xstack=inputs=$n:layout=$(python3 -c "
n=$n;c=6;print('|'.join(f'{(i%c)*360}_{(i//c)*640}' for i in range(n)))")" $out
