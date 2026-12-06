set -e
# id  framesdir
while read id dir; do
  n=$(ls fr/$dir | wc -l)
  ffmpeg -v error -y -framerate 24 -i fr/$dir/f_%04d.png -filter_complex "[0]split[a][b];[a]scale=480:-2,crop=480:270,boxblur=14,eq=brightness=-0.12[bg];[b]scale=-2:270:flags=lanczos[fg];[bg][fg]overlay=(W-w)/2:0" -c:v libx264 -profile:v main -preset slow -crf 25 -pix_fmt yuv420p -movflags +faststart -an out/ui/$id.mp4 < /dev/null
  p=$(printf "fr/$dir/f_%04d.png" $((n*85/100)))
  ffmpeg -v error -y -i $p -filter_complex "[0]split[a][b];[a]scale=480:-2,crop=480:270,boxblur=14,eq=brightness=-0.12[bg];[b]scale=-2:270:flags=lanczos[fg];[bg][fg]overlay=(W-w)/2:0" -q:v 4 out/ui/$id.jpg < /dev/null
  k=1; for pct in 30 62 97; do ffmpeg -v error -y -i $(printf "fr/$dir/f_%04d.png" $((n*pct/100))) -q:v 3 out/stills/${id}_$k.jpg < /dev/null; k=$((k+1)); done
done <<'L'
line_graph graph
hairline minimalistic-graphics
flat_space kurzgesagt
map_route map-route
exploded_view breakdown
low_poly low-poly
voxel_build minecraft
stick_figure stick-figure
cartoon_3d zach
L
# hairline third frame = the branching tree
n=$(ls fr/dan-koe | wc -l); ffmpeg -v error -y -i $(printf "fr/dan-koe/f_%04d.png" $((n*90/100))) -q:v 3 out/stills/hairline_3.jpg < /dev/null
