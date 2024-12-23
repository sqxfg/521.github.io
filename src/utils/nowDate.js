export function getNowData(){
	let d = new Date();
	let str = "";
	str += d.getFullYear() + "-"; //获取当前年份
	str += d.getMonth() + 1 + "-"; //获取当前月份(0--11)
	str += d.getDate() + " ";
	return str
}
