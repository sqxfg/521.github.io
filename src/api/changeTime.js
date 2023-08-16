// 2023-08-10T16:00:00.000Z 转换为 年-月-日
export function changeTime(time) {
	let y = time.getFullYear()
	let m = time.getMonth() + 1
	let d = time.getDate()
	if (m.toString().length == 1) {
		m = "0" + m
	}
	if (d.toString().length == 1) {
		d = "0" + d
	}
	return y + '-' + m + '-' + d
}
