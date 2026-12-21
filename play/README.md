# 東北新幹線 運転シミュレーター

iPad で遊ぶために個人で作っている、東北新幹線（東京〜新青森）の運転シミュレーターです。鉄道会社とは関係のない非公式のものです。まだ作りかけで、車体は仮のもの、車内放送はありません。

## 地図データの出典

- 航空写真・標高・建物・水面: [国土地理院（地理院タイル）](https://maps.gsi.go.jp/development/ichiran.html)。`dem/` は標高タイルを加工して作ったものです。
- 建物: [国土交通省 Project PLATEAU](https://www.mlit.go.jp/plateau/site-policy/) の3D都市モデルを加工して使っています（`pl/`）。
- 道路・線路・建物: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors。`hd/` などのうち OpenStreetMap から作ったデータは [ODbL](https://opendatacommons.org/licenses/odbl/) です。
- 樹木の分布: 地理院の航空写真から推定

## 素材

- 3D 表示: [three.js](https://threejs.org/)（MIT License）
- 文字: Chakra Petch、M PLUS Rounded 1c、BIZ UDPGothic、Fira Sans Condensed、DotGothic16（SIL Open Font License 1.1）
- 質感・空の写真: [ambientCG](https://ambientcg.com/)、[Poly Haven](https://polyhaven.com/)（CC0）
