ons.ready(function(){
	var options = {
		animation : 'slide',
		onTransitionEnd: function(){}
	};
	var navigator1 = document.getElementById('navigator1');
	navigator1.pushPage('page1', options);
});

function goPage(page){
	var options = {
		animation : 'slide',
		onTransitionEnd: function(){}
	};
	var navigator1 = document.getElementById('navigator1');
	navigator1.pushPage(page, options);
}


function change_text(){
	//お知らせ内容
	var msgNewInfo = 'お知らせ 2026/12/4現在';
	document.getElementById('newInfo').innerHTML = msgNewInfo;

	//当面の活動日
	var msgCalender = '<p>当面の活動日 12/5(土)、12/19(土)、1/16(土)、1/30(土)、2/13(土)、2/20(土)<br>※参考情報<br>1/9(土) 和坂小学校区 左義長<br>2/6(土) 和坂小学校 図工展/オープンスクール</p>';
document.getElementById('dayOfAct').innerHTML = msgCalender;

}