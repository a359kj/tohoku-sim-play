# V2.2 東北新幹線ホーム位置改訂版
旧V2の platform.mjs と stations.json を両方置き換え、重ねて表示しない。東北のホーム階だけ。走行、音、停止位置、ATC、時刻表、東海道版は変更しない。
## 3D
単位m、Y=0がレール高。下り進行方向がローカル−Z。layoutは下りに向かって左から右、Pはホーム、Tは通過線、数字は番線。JR東日本の新幹線駅のみ。分岐器、回送線、在来線はモデル外。
```js
const spec=stations.find(s=>s.key===station.key)
const root=platformModel(THREE,spec,{tracks:false,anchorTrack:String(platformNumber)})
```
既存Three.js r170に組み込む。tracks:false はレールと下地を本体側に任せる。anchorTrack は選択番線をX=0に移す。屋根非表示ならroof:false。短い範囲で読み込み、不要になればdispose。
## 座標
geoCenter と各ホームのcenter、outlineは経度・緯度の順。azimuthは北を0として時計回りの下り方位。OSMの輪郭がある場合はこれを優先。localZ は駅中央から各ホーム中央までのモデル相対値、localX は資料の線分中央からの横距離（描画用の中心値はcrossSectionで確認）。fixturesのzは各ホーム中央基準。数値が大きい方が東京側。
routeOffsetは付属geojsonの駅Pointからホーム中央への下り方向投影差の概算。元ルートの駅Pointが端にある例もあるため、既存のstopPosを直接動かさない。ルート描画が駅中央基準ならこの差は足さない。実座標ベースの地図なら駅中央と軌道の最近点で再投影し、列車停止時に編成がホームからはみ出さないことを確認。現行の描画は直線近似、曲線での完全追従は未実装。
## 精度
22駅45ホームにOSMの輪郭を収録。上野は元データ由来の概算。七戸十和田は地図輪郭が10両に満たず、表示長を260mに補正。幅は細長い地図形状に対して設備が収まる下限を設定。番線は乗車案内を優先。新白河など地図と案内が合わない場合がある。
全47面の階段、エスカレーター、EVは各ホームのurlの案内にある近傍号車を利用。各施設の正確な数と座標ではない。10両と17両の停止中心を仮定、1号車東京側、E5平均25.3m、併結部平均21.2mとして算出。前後扉差や編成停車位置差、近接施設の重なり回避によるずれあり。東京のEVではOSM点も参考。待合室、ベンチ、自販機、柱、柵、屋根、乗降口は仮配置。小売店舗と広告は未収録。設備案内から選んで視点移動可能。
## 出典
各駅のurl、各ホームのurl、既存のroute_tohoku.json と tohoku_n02.geojson。地図データは © OpenStreetMap contributors（ODbL 1.0、https://www.openstreetmap.org/copyright ）。OSM由来の輪郭を含むstations.jsonのデータベースはODbL 1.0で提供。画面の帰属表示を維持。

## V2.2 駅名標・くりこま高原
駅名標の長辺はZ方向。両面で隣駅の左右を変える。番線の案内板は別物で従来通り。くりこま高原の壁付け駅名標、縦格子、戸袋、金属扉は https://teishaba.hatenablog.com/entry/tohoku-K13 の写真を参考にした。寸法と設置ピッチは推定。柵は閉状態の外観のみ。実車ドア連動には編成別の停止位置と扉座標を別途使用すること。
金属の反射には本体の環境マップを使用。未設定ならreflectPlatformをimportし、照明とrootをsceneに追加してから以下を1回実行。pointはrootローカルで選択ホーム上の空いた位置。毎フレーム実行しない。
```js
const point=new THREE.Vector3(0,2.9,-18)
const env=reflectPlatform(THREE,renderer,scene,root,point)
```
例のX=0はanchorTrack設定時の線路上。ホームから撮る場合はcrossSection(spec).arr内の該当Pのxからroot.userData.trackOriginを引いて指定。駅破棄時はenv.dispose()と各materialのnormalMap、map、material、geometry、InstancedMeshを解放。
