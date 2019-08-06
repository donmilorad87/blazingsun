'use strict';
	
class BingoTiketSistem {

constructor(iy1, iy2) {

    this._iy1 = iy1;
    this._iy2 = iy2;

 
			this.napraviSablon(iy1,iy2);
			
		if(user.instance.isLoggedIn()){
			this.napisiSistemKvota();
		}
		else{
			this.napisiSistemKvotaLow();
		}

  }
  
sortiraj(){
	 let mdd1= document.getElementById("section1");

	let targetDiv = document.getElementById("section1").getElementsByClassName("circle");
	let arr =[];
	
	for (let i=0; i <targetDiv.length; i++){
		
		arr.push(targetDiv[i].innerHTML);
	}
	arr.sort(function(a, b){return a - b});

	glavniSablon.instance.cleanElement("section1");

	
	for (let i = 0; i<arr.length; i++){
		let broj = document.createElement("div");
		broj.setAttribute("class", "circle");
		broj.setAttribute("onclick", "bingo.instance.dodajBroj(this)");
		broj.innerHTML = arr[i];
		mdd1.appendChild(broj);
		
	}
}

dodajBroj(me) {
  let x = document.getElementsByClassName("numbersContainer");
  let y = document.getElementById('editField');

  
  

 

  
  
  me.setAttribute('onclick','bingo.instance.obrisiBroj(this)');
if(y){
	
	y.parentNode.appendChild(me);

}


  
  
if(this._iy2==4){
	
	

			this._iy2=0;
		
			
			document.getElementById('section1').style.pointerEvents='none';
	
	if(y){
	
	y.parentNode.appendChild(me);

}else{
x[this._iy1].appendChild(me);
}
			
	
}
else{




	if(y){
	
	y.parentNode.appendChild(me);

}else{
x[this._iy1].appendChild(me);
}

this._iy2++;
}



}

editujTiket(me){
	this._iy1--;
		 let mdd1= document.getElementById("section1");
	  let mdd2= document.getElementById("section2");
	let button = document.getElementById("mainButton");

button.style.pointerEvents='none';

		

		
			let x = me.parentNode.getElementsByClassName('circle');
					for(let i=0;i<x.length;i++){
					 this._iy2++;
					 
				}
	

	
	mdd1.style.pointerEvents='all';



		button.setAttribute('style','display:none;');
	 
	let editButton = document.createElement("div");
			editButton.setAttribute("class", "button");
			editButton.setAttribute("id", "editButton");
			editButton.setAttribute('style','border:5px solid green; display:block;margin-top:1%;');
			editButton.setAttribute("onclick", "bingo.instance.predajTiket()");
			editButton.innerHTML = 'Editujte tiket';
		
	let editField = document.createElement("div");
			editField.setAttribute("id", "editField");
			editField.setAttribute('style','display:none;');
		console.log(me.parentNode);
		me.parentNode.appendChild(editField);	
		mdd2.appendChild(editButton);
		
		
let arr1 =[];
let arr2 =[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30];	
	let xx= me.parentNode.getElementsByClassName('circle');
	for(let i=0;i<xx.length;i++){
		 xx[i].setAttribute('style','pointer-events:all;');
		 arr1.push(parseInt(xx[i].innerHTML)-1);
		 
	}
	
	arr1.sort(function(a, b){return a - b});

for (var i = arr1.length -1; i >= 0; i--){
	 arr2.splice(arr1[i],1);
}
  
glavniSablon.instance.cleanElement("section1");

	for (let i = 0; i<arr2.length; i++){
		let broj = document.createElement("div");
		broj.setAttribute("class", "circle");
		broj.setAttribute("onclick", "bingo.instance.dodajBroj(this)");
		broj.innerHTML = arr2[i];
		mdd1.appendChild(broj);
		
	}

}

obrisiBroj(me){


		

	
if(this._iy2 == 0){
	this._iy2=5;

		}
	
document.getElementById('section1').style.pointerEvents='all';

	  let kk =document.getElementById("section1");
	  kk.appendChild(me);
	  me.setAttribute('onclick','bingo.instance.dodajBroj(this)');
			bingo.instance.sortiraj();
	this._iy2--; 
}

dodajTiket() {
document.getElementById('section1').style.pointerEvents='all';


	  let mdd4= document.getElementById("section4");


	let uu = mdd4.getElementsByClassName('xsym');
	let yy = mdd4.getElementsByClassName('esym');
	for (let i=0; i<uu.length;i++){
		uu[i].style.pointerEvents='none';
		yy[i].style.pointerEvents='none';
	}



let button = document.getElementById("mainButton");
button.innerHTML='Predaj Tiket';
button.setAttribute("onclick", "bingo.instance.predajTiket()");
button.style.pointerEvents='all';
 var x = mdd4.getElementsByClassName("numbersContainer");
console.log(this._iy1);
		x[this._iy1].style.background= 'green';
		
		
		let xsym = document.createElement("span");
			xsym.setAttribute("class", "xsym");
			xsym.setAttribute("id", "xsym");
			xsym.setAttribute("onclick", "bingo.instance.izbrisiTiket(this)");
			xsym.innerHTML = 'Izbrisi Tiket';
			xsym.style.pointerEvents='none';
			
		let esym = document.createElement("span");
			esym.setAttribute("class", "esym");
			esym.setAttribute("id", "esym");
			esym.setAttribute("onclick", "bingo.instance.editujTiket(this)");
			esym.innerHTML = 'Edit';
			esym.style.pointerEvents='none';		
		
		
		x[this._iy1].appendChild(xsym);
		x[this._iy1].appendChild(esym);

}

pripremiObjekat(){
	 let mdd4= document.getElementById("section4");
	let element = []; 
	let cuke;
	for(let i =0; i<mdd4.getElementsByClassName('numbersContainer').length;i++){
		cuke=''

		for(let j = 0; j<mdd4.getElementsByClassName('numbersContainer')[i].getElementsByClassName('circle').length;j++){
			 
			cuke +=mdd4.getElementsByClassName('numbersContainer')[i].getElementsByClassName('circle')[j].innerHTML +',';
	
		
	
		}

		cuke = cuke.slice(0, -1)
		cuke += '|';
		

		  
		element.push(cuke);
	
	
		
	
	}
	forntCommController.instance.posaljiServeru('vratiRand',element);
	

}

odigraj (){
	



bingo.instance.pripremiObjekat();


		
	
	
	
}

obnoviSablon() {
 this._iy1 = 0;
 this._iy2 = 0;

	this.napraviSablon(this._iy1,this._iy2);	


	



  }

zapocniIgru(rande){
var rand = rande;

	 let mdd1= document.getElementById("section1");
	  let mdd2= document.getElementById("section2");
	  let mdd3= document.getElementById("section3");
	  let mdd4= document.getElementById("section4");
	let arr =[];

	let x = mdd1.getElementsByClassName('circle');
	let uu = mdd4.getElementsByClassName('xsym');
	let yy = mdd4.getElementsByClassName('esym');
	for (let i=0; i<uu.length;i++){
		uu[i].style.pointerEvents='none';
		yy[i].style.pointerEvents='none';
		uu[i].style.display='none';
		yy[i].style.display='none';
	}
		
		for (let i=0; i<x.length; i++){
		 if(x[i].innerHTML !== ''){
			
			 arr.push(x[i].innerHTML);
		 } 
	 }
	 

	  let xex=mdd3.getElementsByClassName('circleS');
	 for(let i =0;i<xex.length;i++){
		let kezp=rand[i];
	    (function (i,kezp,x) {
			
    setTimeout(function () {
		
		 let novaIgra = document.getElementById("mainButton");
		
			
			novaIgra.setAttribute("style", "pointer-events:none;");
				if(i == 11){
					
					 let novaIgra = document.getElementById("mainButton");
						novaIgra.setAttribute("style", "pointer-events:none;");
						
						     setTimeout(function () { 
							  let novaIgraA = document.createElement("div");
							  novaIgraA.setAttribute('class','button');
								novaIgraA.innerHTML = 'Novo biranje';
								novaIgraA.setAttribute("onclick", "bingo.instance.obnoviSablon()");
								
								mdd2.appendChild(novaIgraA);
							 }, 2000);	
		
		

				}
			novaIgra.innerHTML = '<div style="width:100%; float:left; height:84px; line-height:84px;"> Izvlacenje broj: <span class="circle" style="background:green; float:right;">' + (i+1) + '</span></div>';
	
		let novaIgra2 = document.getElementById("mainButton");

			novaIgra2.innerHTML += '<div style="width:100%; float:left; height:84px; line-height:84px;"> Izvucen broj: <span class="circle" style="float:right;">' + rand[i] +'</span></div>';
	



		


		let randz = document.createElement("div");
			randz.setAttribute("class", "circle");
			randz.innerHTML = rand[i];
			
			for (let i=0; i<x.length; i++){

				 if(x[i].innerHTML == kezp){
		
					 x[i].setAttribute('style','background:green; font-weight:900; color:white;');
				 } 
			}
		xex[i].appendChild(randz); 
	
			let xr = document.getElementsByClassName("numbersContainer");
			for (let i=0;i<xr.length; i++){
					var srecko = xr[i].getElementsByClassName('circle');
					
						for(let j =0; j<srecko.length;j++){
					
							if(srecko[j].innerHTML == kezp){
								srecko[j].setAttribute('style','background:green;');
								srecko[j].setAttribute('class','circle srecko');
								
								let provera = document.createElement("span");
									provera.setAttribute("style", "display:none");		
									//today2.instance.proveriSrecka(xr[i]);	
									
							}	
						}	
			}  
	
	}, 200*i);
  })(i,kezp,x);
		
	 }
	 
				
	
	
	
	
}

izbrisiTiket(me){
	this._iy1--; 
	me.parentElement.style.background ='white';
	me.parentElement.innerHTML='';
	
	let arr =[];
	
	
		
		let button = document.getElementById("mainButton");
			button.innerHTML='Dodaj Tiket';
			button.setAttribute("onclick", "bingo.instance.dodajTiket()");
			button.style.pointerEvents='all';
	
				
	 var x = document.getElementsByClassName("numbersContainer");	
	 
	 for (let i=0; i<x.length; i++){
		 if(x[i].innerHTML !== ''){
			
			 arr.push(x[i].innerHTML);
		 } 
	 }

	 for(let i=0; i<x.length; i++){
		 while (x[i].firstChild) x[i].removeChild(x[i].firstChild);
		 x[i].style.background='white';
	 }
	 for(let i = 0; i<arr.length; i++){
		x[i].innerHTML = arr[i];	
		x[i].style.background='green';
		
	 }
	 
	 }
		
predajTiket() {
	


		if (document.getElementById('editButton')) {
    document.getElementById('editButton').parentNode.removeChild(document.getElementById('editButton'));
	document.getElementById('mainButton').style.display='block';
}
	if (document.getElementById('editField')) {
    document.getElementById('editField').parentNode.removeChild(document.getElementById('editField'));
}
	
let mdd1= document.getElementById("section1");

	if(document.getElementById("editButton")){
				let button = document.getElementById("editButton");
		button.setAttribute('style','display:none');	
		}
	  let x = document.getElementsByClassName("numbersContainer");
	
	for (let i=0;i<x.length; i++){
		if(x[i].innerHTML !== ''){
			
		
		let y= x[this._iy1].getElementsByClassName("circle");
	
		for(let j=0;j<y.length;j++){
			  
			y[j].setAttribute('style',' pointer-events: none;');
				
		
			
			
		}
			

	
			
		

		

		
		}
				
	}

	if(x[this._iy1].getElementsByClassName("circle")[0]){
		if(document.getElementsByClassName("xsym") && document.getElementsByClassName("esym")){
var xsym = document.getElementsByClassName("xsym");
		var esym = document.getElementsByClassName("esym");
			for(let i = 0; i<xsym.length; i++){
				xsym[i].style.pointerEvents='all';
				xsym[i].style.display='block';
				esym[i].style.display='block';
				esym[i].style.pointerEvents='all';
			}
	}
    this._iy1++; 
	document.getElementById('section1').style.pointerEvents='none';
	
	let button = document.getElementById("mainButton");
		button.innerHTML='Dodaj tiket';
		button.setAttribute("onclick", "bingo.instance.dodajTiket()");
		button.style.pointerEvents='all';
		this._iy2 = 0;
		glavniSablon.instance.cleanElement("section1");

		for(let i=0;i<30;i++){
			
			let broj = document.createElement("div");
			broj.setAttribute("class", "circle");
			broj.setAttribute("id", "lotoBroj"+ (i+1) +"");
			broj.setAttribute("onclick", "bingo.instance.dodajBroj(this)");
			broj.innerHTML = i+1;
			
			
			mdd1.appendChild(broj);
			
		}
		
		var xsym = document.getElementsByClassName("xsym");
		var esym = document.getElementsByClassName("esym");
			for(let i = 0; i<xsym.length; i++){
				xsym[i].style.pointerEvents='all';
				xsym[i].style.display='block';
				esym[i].style.display='block';
				esym[i].style.pointerEvents='all';
			}
		
		if(this._iy1 == 5){
				 (function IIFE(){	
			let button = document.getElementById("mainButton");
				button.innerHTML='Zapocni izvlacenje';
				button.setAttribute("onclick", "bingo.instance.odigraj()");
				button.style.pointerEvents='all';
			
				
		
			
			 })();
		}

	}else{
		
	}
	
	 

	
}

napisiSistemKvotaLow() {

	console.log(user);
	
	if(document.getElementById('kestenica')){
		glavniSablon.instance.removeElement('kestenica');
	}
	if(document.getElementById('kokoriceeea')){
		glavniSablon.instance.removeElement('kokoriceeea');
	}
	
	   let bodty= document.getElementById('assideL');	
		let aside = document.createElement("div");
			aside.setAttribute("class", "inner");
			aside.setAttribute("id", "kokoriceeea");
		let naslov = document.createElement("h1");
			naslov.setAttribute("class", "info");	
			naslov.innerHTML='Logged out text zone';
aside.appendChild(naslov);
bodty.appendChild(aside);
}

napisiSistemKvota() {
	if(document.getElementById('kestenica')){
		glavniSablon.instance.removeElement('kestenica');
	}
	if(document.getElementById('kokoriceeea')){
		glavniSablon.instance.removeElement('kokoriceeea');
	}
	   let bodty= document.getElementById('assideL');	
		let aside = document.createElement("div");
			aside.setAttribute("class", "inner");
			aside.setAttribute("id", "kestenica");
			
		let naslov = document.createElement("h1");
			naslov.setAttribute("class", "info");	
			naslov.innerHTML='Sistem izracunavanja kvota:';
			aside.appendChild(naslov)
			
		let olista = document.createElement("ul");
			olista.setAttribute("class", "olista");		
			aside.appendChild(olista)
		
		for( let i=0;i<5;i++){
			let mainLi = document.createElement("li");
				
				mainLi.innerHTML ='Ukupno odigrano brojeva: ' + (i+1) ;
				olista.appendChild(mainLi)
			let malaOl = document.createElement("ol");
				malaOl.setAttribute('class','manlica');
				olista.appendChild(malaOl);
				for(let j=0; j<5;j++){
					
					let uMainLi = document.createElement("li");
						
				
					switch (j) {
								  case 0:
								
									uMainLi.innerHTML='V <span class="verovatnoca">' + this.izracunajVerovatnocu(30,12,(i+1)) + '</span>';
									break;
									case 1:
													
												switch (i) {
													case 0:
														uMainLi.innerHTML='KS: <span class="koeficijentSmanjenja">0.92</span>';
													break;
													
													case 1:
														uMainLi.innerHTML='KS: <span class="koeficijentSmanjenja">0.94</span>';
													break;
													
													case 2:
														uMainLi.innerHTML='KS:<span class="koeficijentSmanjenja">0.96</span>';
													break;	
														
													case 3:
														uMainLi.innerHTML='KS:<span class="koeficijentSmanjenja">0.98</span>';
													break;
													
													case 4:
														uMainLi.innerHTML='KS: <span class="koeficijentSmanjenja">1</span>';
													break;
														
											
								}			
											
									
									break;
									case 2:
									uMainLi.innerHTML='KL:<span class="koeficijentSmanjenjaKvota">0.9</span>';
									break;	
									
									case 3:
										uMainLi.innerHTML='TKV: <span class="tacnaKvota">' + (1/this.izracunajVerovatnocu(30,12,(i+1))) + '</span>';
									break;
									
									case 4:
										(function IIFE(){ 
										setTimeout(function(){ 
										 let kapisla = uMainLi.parentElement.getElementsByClassName('verovatnoca')[0].innerHTML;
										 let kapisla2 = uMainLi.parentElement.getElementsByClassName('koeficijentSmanjenja')[0].innerHTML;
										 let kapisla3= uMainLi.parentElement.getElementsByClassName('koeficijentSmanjenjaKvota')[0].innerHTML;
										uMainLi.innerHTML='KV: <span id="konacnaVrednostKvote">'+(1/kapisla)*kapisla2*kapisla3+'</span>';
									}, 20);
										})();
									break;
										
							
								}
								malaOl.appendChild(uMainLi);
				
					
				
					
				}
				
				
				
					
				let center = document.createElement("div");
				center.setAttribute("class", "center");
				center.setAttribute("id", "center");
				

				
						   
				
				
		}		
			this.racunajKvotee();
			let tabela = document.createElement('div')
				tabela.setAttribute('class','tg-wrap');
				tabela.innerHTML='<table style="border-collapse:collapse;border-spacing:0;margin:0px auto" class="tg"><tbody><tr><th style="font-family:Arial, Helvetica, sans-serif !important;;font-size:14px;font-weight:bold;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:inherit;background-color:#ffffff;text-align:left;vertical-align:top">pogodci \ broj loptica</th><th style="font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:inherit;background-color:#ffffff;text-align:left;vertical-align:top">1</th><th style="font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:inherit;background-color:#ffffff;text-align:left;vertical-align:top">2</th><th style="font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:inherit;background-color:#ffffff;text-align:left;vertical-align:top">3</th><th style="font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:inherit;background-color:#ffffff;text-align:left;vertical-align:top">4</th><th style="font-family:Arial, sans-serif;font-size:14px;font-weight:normal;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:inherit;background-color:#ffffff;text-align:left;vertical-align:top">5</th></tr><tr><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:inherit;background-color:#ffffff;text-align:right;vertical-align:top">1</td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#efefef;text-align:center;vertical-align:top">2.00</td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#efefef;text-align:center;vertical-align:top">2.20</td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#efefef;text-align:center;vertical-align:top">2.42</td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#efefef;text-align:center;vertical-align:top">2.66</td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#efefef;text-align:center;vertical-align:top">2.93</td></tr><tr><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:inherit;background-color:#ffffff;text-align:right;vertical-align:top">2</td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#ffffff;text-align:left;vertical-align:top"></td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#efefef;text-align:center;vertical-align:top">4.50</td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#efefef;text-align:center;vertical-align:top">4.95</td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#efefef;text-align:center;vertical-align:top">5.45</td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#efefef;text-align:center;vertical-align:top">5.99</td></tr><tr><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:inherit;background-color:#ffffff;text-align:right;vertical-align:top">3</td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#ffffff;text-align:left;vertical-align:top"></td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#ffffff;text-align:left;vertical-align:top"></td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#efefef;text-align:center;vertical-align:top">14.00</td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#efefef;text-align:center;vertical-align:top">15.40</td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#efefef;text-align:center;vertical-align:top">16.94</td></tr><tr><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:inherit;background-color:#ffffff;text-align:right;vertical-align:top">4</td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#ffffff;text-align:left;vertical-align:top"></td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#ffffff;text-align:left;vertical-align:top"></td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#ffffff;text-align:left;vertical-align:top"></td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#efefef;text-align:center;vertical-align:top">45</td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#efefef;text-align:center;vertical-align:top">49.5</td></tr><tr><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:inherit;background-color:#ffffff;text-align:right;vertical-align:top">5</td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#ffffff;text-align:left;vertical-align:top"></td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#ffffff;text-align:left;vertical-align:top"></td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#ffffff;text-align:left;vertical-align:top"></td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#ffffff;text-align:left;vertical-align:top"></td><td style="font-family:Arial, sans-serif;font-size:14px;padding:10px 5px;border-style:solid;border-width:1px;overflow:hidden;word-break:normal;border-color:#000000;background-color:#efefef;text-align:center;vertical-align:top">150</td></tr></tbody></table>';
			bodty.appendChild(aside);
			bodty.appendChild(tabela);
			
  }

racunajKvotee() {
	
		
		

	var arr = Array.prototype.slice.call( document.getElementsByClassName('manlica') )
	console.log(arr);
	


		
				let konacnaKvota= document.getElementById('konacnaVrednostKvote');	
				let koeficijentSmanjenjaKvota= document.getElementById('koeficijentSmanjenjaKvota');	
				let koeficijentSmanjenja= document.getElementById('koeficijentSmanjenja');	
				let verovatnoca= document.getElementById('verovatnoca');
				console.log(verovatnoca);
				
		
	}
	
factorialize(num) {

var result = num;
  if (num === 0 || num === 1) 
    return 1; 
  while (num > 1) { 
    num--;
    result *= num;
  }
  return result;
}

izracunajVerovatnocu(z,n,w) {
		
		return(this.factorialize(z-w)*this.factorialize(n))/(this.factorialize(z)*(this.factorialize(n-w)));
		
	}

napraviSablon(iy1,iy2) {

   let bodty= document.getElementById('body');	

		

			
   if(document.getElementById('center')){
      var center= document.getElementById('center');
	  glavniSablon.instance.cleanElement("center");
	}else{
		var center = document.createElement("div");
			center.setAttribute("class", "center");
			center.setAttribute("id", "center");

	}


let left = document.createElement("div");
left.setAttribute("class", "left");

let section3 = document.createElement("div");
section3.setAttribute("class", "inner");
section3.setAttribute("id", "section3");

for(let i =0; i<12; i++){
let circleS = document.createElement("div");
circleS.setAttribute("class", "circleS");
circleS.setAttribute("style", "pointer-events:none;");
section3.appendChild(circleS);
}
let section4 = document.createElement("div");
section4.setAttribute("class", "inner");
section4.setAttribute("id", "section4");





for(let i = 0; i<5;i++){
			(function IIFE(){ 
			let numbersContainer = document.createElement("div");
numbersContainer.setAttribute("class", "numbersContainer");
	section4.appendChild(numbersContainer);
	})();
}
left.appendChild(section3);
left.appendChild(section4);

let right = document.createElement("div");
right.setAttribute("class", "right");

let section1 = document.createElement("div");
section1.setAttribute("class", "inner");
section1.setAttribute("id", "section1");

for(let i = 0; i<30; i++){
let broj = document.createElement("div");
	broj.setAttribute("class", "circle");
	broj.setAttribute("id", "lotoBroj"+ (i+1) +"");
	broj.setAttribute("onclick", "bingo.instance.dodajBroj(this)");
	broj.innerHTML = i+1;
	
	
	section1.appendChild(broj);
}

let section2 = document.createElement("div");
section2.setAttribute("class", "inner");
section2.setAttribute("id", "section2");

let button = document.createElement("div");
	button.setAttribute("class", "button");
	button.setAttribute("id", "mainButton");
	button.innerHTML = 'Dodaj tiket';
	button.setAttribute("onclick", "bingo.instance.dodajTiket()");
	section2.appendChild(button);


right.appendChild(section1);
right.appendChild(section2);

center.appendChild(left);
center.appendChild(right);

			


  }
  
}
class TokenController {

constructor() {



		

  }

napraviToken(microtime,stranica,korisnik){
	
	 forntCommController.instance.posaljiServeru('napraviToken',microtime,stranica,korisnik);
	 
 }

proveriToken(korisnik,token,stranicaa,nivoPristupa){
	console.log('jebacina 123 : ' + nivoPristupa);
	forntCommController.instance.posaljiServeru('proveriToken',korisnik,token,stranicaa,nivoPristupa);
}
}
class PageController {

constructor() {


	
		this.napraviGlavnuStranicu();
		
	
  }

inicijalizujStranicu(){

	 	let useree=cookieController.instance.getCookie("documentCookie");
		console.log(useree);
	let d = new Date();
		let n = d.getMilliseconds();
			let stranica = user.instance.stranica;
		let korisnik = user.instance.korisnik;
		  
		  if(user.instance.logovan === 'da'){
				  
				  tokenController.instance.napraviToken(n,stranica,user.instance.korisnik);
				  
				    
		  }else{
	
			     this.pomocnikInicijalizacije();
		  }
		  
		console.log('kuraca');

		  
					
	
}
pomocnikInicijalizacije(){
	let stranica = user.instance.stranica;
	
		switch (stranica) {
			
			  case 'bingo':
					bingo.instance = new BingoTiketSistem(0, 0);
					 
					url.instance.push_state(stranica, 'Bingo | Blazing Sun','https://blazingsun.space/bingo');
					eventController.instance.pageChangeRemoveEvent(stranica);
				break;
				
			  case 'naslovna':
					homepage.instance = new Homepage();
					eventController.instance.pageChangeRemoveEvent(stranica);
					url.instance.push_state(stranica, 'Naslovna | Blazing Sun','https://blazingsun.space/naslovna');
				break;
		}
	
	
}
napraviGlavnuStranicu(){
	
	user.instance.stranica='naslovna';
	user.instance.adresa='https://blazingsun.space/naslovna';
	user.instance.naslov='Naslovna | Blazing Sun';
	document.title = 'Naslovna | Blazing Sun';
		this.inicijalizujStranicu();
		
		
  }

napraviBingoStranicu(){
	
	user.instance.stranica='bingo';
	user.instance.adresa='https://blazingsun.space/bingo';
	user.instance.naslov='Bingo | Blazing Sun';
	document.title = 'Bingo | Blazing Sun';
		this.inicijalizujStranicu();		
		  }
}

class CookieController {

constructor(cname, exdays) {
	
	let user=this.getCookie("documentCookie");

	this.setCookie(cname,user,exdays);
	
 }	
 
setCookie(cname,cvalue,exdays) {
  var d = new Date();
  d.setTime(d.getTime() + (exdays*24*60*60*1000));
  var expires = "expires=" + d.toGMTString();

  document.cookie = cname + "=" + cvalue + ";" + expires + ";" + ";path=/";
}

getCookie(cname) {
  var name = cname + "=";
  var decodedCookie = decodeURIComponent(document.cookie);
  var ca = decodedCookie.split(';');
  for(var i = 0; i < ca.length; i++) {
    var c = ca[i];
    while (c.charAt(0) == ' ') {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}

checkCookie(paras,pokazivac) {
  var user=this.getCookie(pokazivac);
  if (user != "") {
   //alert("Welcome again " + user);
   let useresss = paras;
   console.log('ovo su useres paras jebaci: '+ useresss);
	let obiz = JSON.parse(useresss);
		console.log(obiz);
	 tokenController.instance.proveriToken(obiz.korisnik,obiz.token,obiz.stranica,obiz.nivopristupa);
	 
	
	 

	 
	
  } else {
	  
				

				user = '{"korisnik":"gost","nivopristupa":"0", "logovan":"ne","stranica":"naslovna","adresa":"https://blazingsun.space/naslovna","token":"01234567899876543210"}';
			
			

   console.log('Gost user je postavljen');
  


  }
}
}



class BuildController {
	
constructor() {
   document.brojacHelpIme = 0;
	document.brojacHelpEmail = 0;
	document.brojacHelpPass = 0;
 
	document.brojacHelpImeLog =0;
	document.brojacHelpPassLog =0;
 
	this.napraviGlavniSablon();
	this.napuniHeader();
	this.napuniFooter();
	
	this.napraviFrontControlerComunicationPolje();
		
		if(user.instance.isLoggedIn()){
			
		}else{
			this.napraviLogReg();
		}

				var xzy = window.location.href;
				
 if (xzy.indexOf("/?aktivirajNalog=") >= 0) {
			console.log('testarica');
		

 }



  }

napraviGlavniSablon(){
	   let body = document.getElementById("body");
	    let aside = document.createElement("div");
	   let  glavniCont = document.createElement("div");
			glavniCont.setAttribute('class','glavniCont');
			glavniCont.setAttribute('id','glavniCont');
		
	let  header = document.createElement("div");
			header.setAttribute('class','header');
			header.setAttribute('id','header');
			glavniCont.appendChild(header);
		if(document.getElementById('assideL')){
			
		}
		else{
				
			aside.setAttribute("id", "assideL");
			aside.setAttribute("class", "inner");
			aside.setAttribute('style','float: left;left: 0;margin-left: 1vw;');
				
						
			glavniCont.appendChild(aside);
			
			
		}		
			
	let  center = document.createElement("div");
			center.setAttribute('class','center');
			center.setAttribute('id','center');
			glavniCont.appendChild(center);		
	if(document.getElementById('assideR')){
			
		}
		else{
			
		
			let asideR = document.createElement("div");
			asideR.setAttribute("id", "assideR");
			asideR.setAttribute("class", "inner");
			asideR.setAttribute('style','float: right;right: 0;margin-right: 1vw;');
	let asideR2 = document.createElement("div");
			asideR2.setAttribute("id", "assideR2");
			asideR2.setAttribute("class", "inner");
			asideR2.setAttribute('style','float: right;right: 0;margin-right: 1vw;');
			
			glavniCont.appendChild(asideR);
			glavniCont.appendChild(asideR2);
		
			
		}		
			
	let  footer = document.createElement("div");
			footer.setAttribute('class','footer');
			footer.setAttribute('id','footer');
				
	
  
	
			
		glavniCont.appendChild(footer);		
	  body.appendChild(glavniCont);		
	  
  }

napuniFooter(){
	  	let footer = document.getElementById('footer');	
	let footerContent= document.createElement('p');
		footerContent.innerHTML='Blazing Sun 2019. Sva prava zadrÅ¾ana.';

	footer.appendChild(footerContent);
  }

napuniHeader(){
			let header = document.getElementById('header');	
		let homepage= document.createElement('div');
		homepage.setAttribute('class','logo');
		homepage.setAttribute('id','homeStranica');
		//homepage.setAttribute('onclick','page.instance.napraviGlavnuStranicu()');
		
	
		
		let logoh1= document.createElement('h1');
		logoh1.setAttribute('class','logoh1');
		logoh1.innerHTML='Naslovna strana';
		homepage.appendChild(logoh1);
		header.appendChild(homepage);
			let bingo= document.createElement('div');
		bingo.setAttribute('class','menuItem');

		let logoh1b= document.createElement('h1');
		logoh1b.setAttribute('class','logoh1');
		logoh1b.setAttribute('id','bingoStranica');
		//logoh1b.setAttribute('onclick','page.instance.napraviBingoStranicu()');
		logoh1b.innerHTML='Bingo';
		
		bingo.appendChild(logoh1b);
			header.appendChild(bingo);
		eventController.instance.pageChangeEvents();	
	}


napraviLogReg(){
	 let aside = document.getElementById('assideR');
	 let loginDiv = document.createElement("div");
			loginDiv.setAttribute('class','loginDiv');
			loginDiv.setAttribute('id','loginDiv');
		
			loginDiv.innerHTML='Log in';
	  let loginDivCont = document.createElement("div");
			loginDivCont.setAttribute('class','loginDiv');
			loginDivCont.setAttribute('id','loginDivCont');
		 let loginDivCont2 = document.createElement("div");
			loginDivCont2.setAttribute('class','loginDiv');
			loginDivCont2.setAttribute('id','loginDivCont2');
			
			
			aside.appendChild(loginDiv);
			
	 let regDiv = document.createElement("div");
			regDiv.setAttribute('class','regDiv');
		
			regDiv.setAttribute('id','regDiv');
			regDiv.innerHTML='Registracija';
	  let regDivCont = document.createElement("div");
			regDivCont.setAttribute('class','regDiv');
			regDivCont.setAttribute('id','regDivCont');	
		  let regDivCont2 = document.createElement("div");
			regDivCont2.setAttribute('class','regDiv');
			regDivCont2.setAttribute('id','regDivCont2');		
			
			aside.appendChild(regDiv);			
		 let regDivContUpper = document.createElement("div");	
			regDivContUpper.setAttribute('class','regDivContUpper');
			regDivContUpper.setAttribute('id','regDivContUpper');	
		
			regDivContUpper.appendChild(loginDivCont);	
				
			regDivContUpper.appendChild(regDivCont);
				aside.appendChild(regDivContUpper);	
				
			let regDivContBottom = document.createElement("div");	
			regDivContBottom.setAttribute('class','regDivContBottom');
			regDivContBottom.setAttribute('id','regDivContBottom');	
			
				regDivContBottom.appendChild(loginDivCont2);
				regDivContBottom.appendChild(regDivCont2);
				
				aside.appendChild(regDivContBottom);
				
				eventController.instance.logRegEvents();
	
 } 

napraviLogSablon(){


	
	let aside = document.getElementById('assideR');
		let formz = document.createElement("div");
			formz.setAttribute("id", "formLog");
	
			
		let fieldset = document.createElement("fieldset");
			fieldset.setAttribute('id','fieldsetLog');
			
			let legendl = document.createElement("legend");
			
		    legendl.innerHTML='Log in (sva polja su obavezna)';
			fieldset.appendChild(legendl);
		let inputH = document.createElement("input");
			inputH.setAttribute('type','hidden');
			inputH.setAttribute('name','pokazivacLog');
			inputH.setAttribute('id','pokazivacLog');
			inputH.setAttribute('value','log');
			fieldset.appendChild(inputH);	
		let labelK = document.createElement("label");
			labelK.setAttribute('for','usernameLog');
			labelK.innerHTML='Korisnicko ime: <span class="obavezno">*</span>';
			fieldset.appendChild(labelK);
		let inputU = document.createElement("input");
			inputU.setAttribute('type','text');
			inputU.setAttribute('placeholder','Korisnicko ime');
			inputU.setAttribute('pattern','.{6,32}');
			inputU.setAttribute('name','usernameLog');
			inputU.setAttribute('id','usernameLog');
			inputU.setAttribute('required','');
			inputU.setAttribute('title','Minimum 6 karaktera, maksimum 32.');
			fieldset.appendChild(inputU);
		let labelK2 = document.createElement("label");
			labelK2.setAttribute('for','usernameLog');
			labelK2.setAttribute('id','usernameLogLog2');
			labelK2.innerHTML='';
			fieldset.appendChild(labelK2);	
		let labelP = document.createElement("label");
			labelP.setAttribute('for','passwordLog');
			labelP.innerHTML='Password: <span class="obavezno">*</span>';
			fieldset.appendChild(labelP);
		let inputP = document.createElement("input");
			inputP.setAttribute('type','password');
			inputP.setAttribute('placeholder','Password');
			inputP.setAttribute('pattern','.{6,32}');
			inputP.setAttribute('name','passwordLog');
			inputP.setAttribute('id','passwordLog');
			inputP.setAttribute('required','');
			inputP.setAttribute('title','Minimum 6 karaktera, maksimum 32.');
	fieldset.appendChild(inputP);
	

			formz.appendChild(fieldset);
			
			
			let loginCont= document.getElementById('loginDivCont');	
			loginCont.appendChild(formz);
			aside.appendChild(loginCont);
		
	

}

napraviRegSablon(){

	
	let aside = document.getElementById('assideR');
		let formz = document.createElement("div");
			formz.setAttribute("id", "formReg");
	
			
		let fieldset = document.createElement("fieldset");
			fieldset.setAttribute('id','fieldsetReg');
		let legend = document.createElement("legend");
			legend.innerHTML='Registracija (sva polja su obavezna)';
			fieldset.appendChild(legend);
		let inputH = document.createElement("input");
			inputH.setAttribute('type','hidden');
			inputH.setAttribute('name','pokazivacReg');
			inputH.setAttribute('id','pokazivacReg');
			inputH.setAttribute('value','reg');
			fieldset.appendChild(inputH);
		let labelK = document.createElement("label");
			labelK.setAttribute('for','usernameReg');
			labelK.innerHTML='Korisnicko ime: <span class="obavezno">*</span>';
			fieldset.appendChild(labelK);
		let inputU = document.createElement("input");
			inputU.setAttribute('type','text');
			inputU.setAttribute('placeholder','Korisnicko ime (6 - 32 karaktera)');
			inputU.setAttribute('pattern','.{6,32}');
			inputU.setAttribute('name','usernameReg');
			inputU.setAttribute('id','usernameReg');
			inputU.setAttribute('required','');
			inputU.setAttribute('title','Minimum 6 karaktera, maksimum 32.');
			fieldset.appendChild(inputU);
		let labelK2 = document.createElement("label");
			labelK2.setAttribute('for','usernameReg');
			labelK2.setAttribute('id','usernameRegLabDown');
			fieldset.appendChild(labelK2);	
		let labelE = document.createElement("label");
			labelE.setAttribute('for','email');
			labelE.innerHTML='Email: <span class="obavezno">*</span>';
			fieldset.appendChild(labelE);
		let inputE = document.createElement("input");
			inputE.setAttribute('type','email');
			inputE.setAttribute('placeholder','Email (max 64 karaktera)');
			inputE.setAttribute('size','64');
			inputE.setAttribute('name','email');
			inputE.setAttribute('id','email');
			inputE.setAttribute('required','');
			inputE.setAttribute('title','Email (max 64 karaktera)');
			fieldset.appendChild(inputE);
		let labelE2 = document.createElement("label");
			labelE2.setAttribute('for','email');
			labelE2.setAttribute('id','emailRegLabDown');
			fieldset.appendChild(labelE2);	
		let labelP = document.createElement("label");
			labelP.setAttribute('for','passwordReg');
			labelP.innerHTML='Password: <span class="obavezno">*</span>';
			fieldset.appendChild(labelP);
		let inputP = document.createElement("input");
			inputP.setAttribute('type','password');
			inputP.setAttribute('placeholder','Password (6 - 32 karaktera)');
			inputP.setAttribute('pattern','.{6,32}');
			inputP.setAttribute('name','passwordReg');
			inputP.setAttribute('id','passwordReg');
			inputP.setAttribute('required','');
			inputP.setAttribute('title','Minimum 6 karaktera, maksimum 32.');
			fieldset.appendChild(inputP);
		let labelPP = document.createElement("label");
			labelPP.setAttribute('for','confirm_password');
			labelPP.innerHTML='Ponovite password: <span class="obavezno">*</span>';
			fieldset.appendChild(labelPP);	
		let inputPP = document.createElement("input");
			inputPP.setAttribute('type','password');
			inputPP.setAttribute('placeholder','Potvrdite password');
			inputPP.setAttribute('pattern','.{6,32}');
			inputPP.setAttribute('name','confirm_password');
			inputPP.setAttribute('id','confirm_password');
			inputPP.setAttribute('required','');
			inputPP.setAttribute('title','Minimum 6 karaktera, maksimum 32.');
			fieldset.appendChild(inputPP);	
		let labelPP2 = document.createElement("label");
			labelPP2.setAttribute('for','confirm_password');
			labelPP2.setAttribute('id','confirm_password_downLab');
			fieldset.appendChild(labelPP2);	
		

			formz.appendChild(fieldset);
		let regCont= document.getElementById('regDivCont');	
			regCont.appendChild(formz);
			aside.appendChild(regCont);
			

			
		
			
			}

cleanElement(elementId){
	var element = document.getElementById(elementId);
	while (element.firstChild) element.removeChild(element.firstChild);
}

removeElement(elementId) {
    // Removes an element from the document
    var element = document.getElementById(elementId);
    element.parentNode.removeChild(element);
}



napraviHomeSablon(){
	 	if(document.getElementById('kestenica')){
		glavniSablon.instance.removeElement('kestenica');
	}
	if(document.getElementById('kokoriceeea')){
		glavniSablon.instance.removeElement('kokoriceeea');
	}
		glavniSablon.instance.cleanElement('center');	
		 let center= document.getElementById('center');
		
		let element=document.createElement('div');
		let element2=document.createElement('div');
			element2.innerHTML='Not Logedd in conntent';
			
		element.appendChild(element2);
		center.appendChild(element);
  }
  
napraviHomePremiumSablon(){
	 	if(document.getElementById('kestenica')){
		glavniSablon.instance.removeElement('kestenica');
	}
	if(document.getElementById('kokoriceeea')){
		glavniSablon.instance.removeElement('kokoriceeea');
	}
		glavniSablon.instance.cleanElement('center');	
		 let center= document.getElementById('center');
		
		let element=document.createElement('div');
		let element2=document.createElement('div');
			element2.innerHTML='Home Premium Logedd in conntent';
			
		element.appendChild(element2);
		center.appendChild(element);
  } 

napraviFrontControlerComunicationPolje(){
	let aside = document.getElementById('assideR2');
	let communicationField=document.createElement('div');
		communicationField.setAttribute('class','commField');
		communicationField.setAttribute('id','commField');
		
	let communicationImgDiv=document.createElement('div');
		communicationImgDiv.setAttribute('class','commField');
		communicationImgDiv.setAttribute('id','communicationImgDiv');	

	let communicationCommDiv=document.createElement('div');
		communicationCommDiv.setAttribute('class','commField');
		communicationCommDiv.setAttribute('id','communicationCommDiv');	
	
	
	let communicationCommwDiv=document.createElement('canvas');
		communicationCommwDiv.setAttribute('class','commFielde');
		communicationCommwDiv.setAttribute('id','loadingCanvas');		

		communicationImgDiv.appendChild(communicationCommwDiv);
		
		communicationField.appendChild(communicationImgDiv);
		communicationField.appendChild(communicationCommDiv);
		
		aside.appendChild(communicationField);
}





napraviReg(){
	
	if(document.getElementById('formLog')){

	
		document.getElementById('loginDivCont').style.display='none';
				document.getElementById('formLog').style.display='none';
				eventController.instance.removeValidateLogEvents();
				glavniSablon.instance.removeElement('formLog');
				logining.instance='';
				
				
				this.superReg();
		
		}
		else{
		
		
			this.superReg();
			
		}
	
		
	
	
} 

superReg(){

	if(document.getElementById('formReg')){
	
			if(document.getElementById('regDivCont').style.display == 'none'){
				this.napraviRegSablon();	
				document.getElementById('regDivCont').style.display='block';
				document.getElementById('formReg').style.display='block';
				eventController.instance.validateRegEvents();
				
			}
			else{
				document.getElementById('regDivCont').style.display='none';
				document.getElementById('formReg').style.display='none';
				eventController.instance.removeValidateRegEvents();
				glavniSablon.instance.removeElement('formReg');
				register.instance='';
			
			}
	
	}
else{
		this.napraviRegSablon();	
		
		document.getElementById('formReg').style.display='block';
		document.getElementById('regDivCont').style.display='block';
		
		
		
		
	eventController.instance.validateRegEvents();

	}
	
}





prikaziRegDugme() {


		if( document.brojacHelpIme == 1 && document.brojacHelpEmail == 1 && document.brojacHelpPass == 1){
			if(document.getElementById('submitReg')){
				this.removeElement('submitReg');
			}
			console.log('svi parametri su ok');
			
			let fieldset = document.getElementById("fieldsetReg");
				
		let submitReg = document.createElement("button");
			submitReg.setAttribute('class','submitReg');

			submitReg.setAttribute('id','submitReg');
			submitReg.innerHTML='Registruj se';
			fieldset.appendChild(submitReg);

			document.getElementById("submitReg").addEventListener("click", function(){
					forntCommController.instance.posaljiServeru('reg');
				}, false);
		}	
		else{
			console.log('nisu svi parametri ok');
			if(document.getElementById('submitReg')){
				this.removeElement('submitReg');
			}
			
			
		}
			
}

confirmPassword(password,confirm_password){

  if(password.value != confirm_password.value) {
		console.log('passwordi moraju biti jednaki');
		
		document.brojacHelpPass=0;
		this.prikaziRegDugme();	
	
		document.getElementById('confirm_password_downLab').innerHTML ='Paswordi se ne podudaraju';
  }
  else {
	  
	  if(password.value != '' && confirm_password.value != ''){
	  console.log('ovo je ok');
	
	document.brojacHelpPass=1;
	this.prikaziRegDugme();
	document.getElementById('confirm_password_downLab').innerHTML ='Paswordi se podudaraju';
	}
  }
  

}

validirajKorisnickoIme(username){
 
  if(username.value.length<6 || username.value.length>32) {
		console.log('korisnicko 6 - 32 karaktera mora biti');

	
	  document.brojacHelpIme = 0;
		this.prikaziRegDugme();
		
  }
  else {

	
			


	
	  forntCommController.instance.posaljiServeru('proverikorime');
	  
  }
  

}

validirajEmail(email){
 
  if(email.value.length<6 || email.value.length>64) {
		console.log('email mora biti od 6 do 64');
		document.brojacHelpEmail =0;
		this.prikaziRegDugme();

		
		
  }
  else {
	  	 
	  
	
	  forntCommController.instance.posaljiServeru('proveriemail');
	
  }
  

}



napraviLog(){
	
		if(document.getElementById('formReg')){
			document.getElementById('regDivCont').style.display='none';
				document.getElementById('formReg').style.display='none';
				eventController.instance.removeValidateRegEvents();
				glavniSablon.instance.removeElement('formReg');
				
				register.instance='';
				
			this.superLog();
		}
	else{
		
		
		this.superLog();
	}



}

superLog(){

	
		if(document.getElementById('formLog')){
			if(document.getElementById('loginDivCont').style.display =='none'){
				this.napraviLogSablon();
				eventController.instance.validateLogEvents();
				document.getElementById('loginDivCont').style.display='block';
				document.getElementById('formLog').style.display='block';
			}
			else{
				document.getElementById('loginDivCont').style.display='none';
				document.getElementById('formLog').style.display='none';
				eventController.instance.removeValidateLogEvents();
				glavniSablon.instance.removeElement('formLog');
				logining.instance='';
			}
		
	
	}
else{
		
		this.napraviLogSablon();	
		document.getElementById('formLog').style.display='block';	
		document.getElementById('loginDivCont').style.display='block';	
			
			
		eventController.instance.validateLogEvents();

		
}


}

prikaziLogDugme() {
	console.log('brojacImeLog  ' + document.brojacHelpImeLog);
	console.log('brojacPasLog  ' + document.brojacHelpPassLog);
		if( document.brojacHelpImeLog == 1 && document.brojacHelpPassLog == 1){
			if(document.getElementById('submitLog')){
				this.removeElement('submitLog');
			}
		
			console.log('svi parametri su ok');
			
		let fieldset = document.getElementById("fieldsetLog");
				

		
		let submitLog = document.createElement("button");
			submitLog.setAttribute('class','submitLog');
			submitLog.setAttribute('id','submitLog');
			submitLog.innerHTML='Log in';
			fieldset.appendChild(submitLog);
			
			
			

			document.getElementById("submitLog").addEventListener("click", function(){
					forntCommController.instance.posaljiServeru('log');
				}, false);
		
		}	
		else{
			console.log('nisu svi parametri ok');
			if(document.getElementById('submitLog')){
				this.removeElement('submitLog');
			}
			
			
		}
			
}



validateUsernameLog(username){

	
	
  if(username.value.length<6 || username.value.length>32) {
		console.log('korisnicko 6 - 32 karaktera mora biti');
		document.brojacHelpImeLog=0;
		this.prikaziLogDugme();
		
  }
  else {
	  console.log('tako treba');
	
		forntCommController.instance.posaljiServeru('proverikorimeLog');
	
  }
  

}

validatePasswordLog(password){
 
  if(password.value.length<6 || password.value.length>32) {
		console.log('korisnicko 6 - 32 karaktera mora biti');
		document.brojacHelpPassLog =0;
		this.prikaziLogDugme();
  }
  else {
	  console.log('tako treba');
	  document.brojacHelpPassLog =1;
	  this.prikaziLogDugme();
  }
  

}   


}  

class UrlController {
	
constructor(content, title, url) {

 
    this._content = content;
    this._title = title;
	this._url = url;
	
	this.push_state();
	
	
	window.addEventListener('popstate', function (event) {
    if (history.state && history.state.id === 'naslovna') {

			homepage.instance = new Homepage();
		
		document.title = "Naslovna | Blazing Sun";
    }
	else if (history.state && history.state.id === 'bingo') {

		bingo.instance = new BingoTiketSistem(0, 0);
		document.title = "Bingo | Blazing Sun";
	
    } 
}, false);
	
  }

push_state(content, title, url){
	  let contente,titlete, urle;
	  if(content){
		  contente = content;
	  }
	  else {
		  contente = this._content;
		  
	  }
	  if (title){
		  titlete = title;
	  }
	  else{
		  titlete = this._title;
	  }
	    if (url){
		  urle = url;
	  }
	  else{
		  urle = this._url;
	  }
	  history.pushState({
    id: contente
}, titlete, urle);
document.title = titlete;
	
	
	this.pomocnikInicijalizacije(contente);
	
	  
  }
  

pomocnikInicijalizacije(content){
	
	
		switch (content) {
			
			  case 'bingo':
					bingo.instance = new BingoTiketSistem(0, 0);
					eventController.instance.pageChangeRemoveEvent(content);
				break;
				
			  case 'naslovna':
					homepage.instance = new Homepage();
					eventController.instance.pageChangeRemoveEvent(content);
				break;
		}
	
	
}	
	 
 
  
}



class UserController {
	
constructor(korisnik,nivopristupa,logovan,stranica,token,adresa,naslov ) {


	
	 this._korisnik = korisnik;
	  this._nivopristupa = nivopristupa;
	   this._logovan = logovan;
	    this._stranica = stranica;
		 this._token = token;
		this._adresa = adresa;
		 this._naslov = naslov; 

	this.takeCookie();

				var xzy = window.location.href;
				
 if (xzy.indexOf("?aktivirajNalog") >= 0) {
			console.log('testarica');
		   forntCommController.instance.posaljiServeru('aktNal');
		    
	 
	
 }


  }
  
  

get korisnik() {
    return this._korisnik;
  }
  
set korisnik(korisnik) {
    
	this._korisnik = korisnik;
  }

get nivopristupa() {
    return this._nivopristupa;
  }
  
set nivopristupa(nivopristupa) {
    
	this._nivopristupa = nivopristupa;
  }  
get logovan() {
    return this._logovan;
  }
  
set logovan(logovan) {
    
	this._logovan = logovan;
  } 
get stranica() {
    return this._stranica;
  }
  
set stranica(stranica) {
    
	this._stranica = stranica;
  }
get token() {
    return this._token;
  }
  
set token(token) {
    
	this._token = token;
  }   

takeCookie(){
	
	let kokoje = cookieController.instance.getCookie('documentCookie');
	
	   

  if (kokoje != "") {
	  let kikoje = JSON.parse(kokoje);
	
		this._korisnik = kikoje.korisnik;
		this._nivopristupa = kikoje.nivopristupa;
		this._logovan = kikoje.logovan;
		this._stranica = kikoje.stranica;
		this._token = kikoje.token;
		this._adresa = kikoje.adresa;
		this._naslov = kikoje.stranica.charAt(0).toUpperCase() + ' | Blazing Sun'; 
		
			 console.log(kikoje);
		 }
		console.log(kokoje);	
	
}
isLoggedIn(){
	if(this._logovan === 'da'){
		this.srediLoggedIn();
		return true;
		
	}
	else{
		return false;
	}
}

logoutNow(){
	
		this._korisnik = 'gost';
		this._nivopristupa = 0;
		this._logovan = 'ne';
		let s = window.location.pathname;
			s = s.substr(1);
		this._stranica = s;
		this._token = '01234567899876543210';
		this._adresa = window.location.href;
		this._naslov = s.charAt(0).toUpperCase() + ' | Blazing Sun'; 
		
			cookieController.instance.setCookie('documentCookie', '', 0);
			glavniSablon.instance.cleanElement('assideR');
			glavniSablon.instance.napraviLogReg();
		
			switch (s) {
			
			  case 'bingo':
					bingo.instance = new BingoTiketSistem(0, 0);
					 
					url.instance.push_state('bingo', 'Bingo | Blazing Sun','https://blazingsun.space/bingo');
				break;
				
			  case 'naslovna':
					homepage.instance = new Homepage();
					url.instance.push_state('naslovna', 'Naslovna | Blazing Sun','https://blazingsun.space/naslovna');
				break;
		}
	
		
		
}
srediLoggedIn() {
	if(document.getElementById('assideRLogOut')){
		glavniSablon.instance.removeElement('assideRLogOut');
	}
	let assideR = document.getElementById('assideR');
				let	assideRLogOut = document.createElement('div');
					assideRLogOut.setAttribute('class','assideRLogOut');
					assideRLogOut.setAttribute('id','assideRLogOut');
					assideRLogOut.innerHTML='Log out';
				assideR.appendChild(assideRLogOut);	
				
				eventController.instance.logoutEvent();
	
}
}

class EventController {
	
	
	constructor() {
	


}
removeLogoutEvents(){
	
	document.getElementById('assideRLogOut').onkeyup = null;
	
}
removelogRegEvents(){
	document.getElementById('loginDiv').onkeyup = null;
	document.getElementById('regDiv').onkeyup = null;
}
removeValidateRegEvents(){
	document.getElementById('email').onkeyup = null;
	document.getElementById('usernameReg').onkeyup = null;
	document.getElementById('passwordReg').onkeyup = null;
	document.getElementById('confirm_password').onkeyup = null;
	

	
}

removeValidateLogEvents(){
	document.getElementById('passwordLog').onkeyup = null;
	document.getElementById('usernameLog').onkeyup = null;

	


	
}	

pageChangeRemoveEvent(parameter){

let bingo = document.getElementById("bingoStranica"), home = document.getElementById("homeStranica");
	 	
	
	if(parameter == 'naslovna'){
	
		document.getElementById('homeStranica').onclick = null;
		
		if(document.getElementById('bingoStranica').onclick == null){
					bingo.onclick = function() {
					page.instance.napraviBingoStranicu();
			}
		}
	}
	else if(parameter == 'bingo'){
		
		 document.getElementById('bingoStranica').onclick = null;
		 
		 if(document.getElementById('homeStranica').onclick == null){
					home.onclick = function() {
					page.instance.napraviGlavnuStranicu();
			}
		}
		 
	}
	else{
		console.log('za tu stranicu nemamo pravilo');
	}
}

pageChangeEvents(){
	let bingo = document.getElementById("bingoStranica"), home = document.getElementById("homeStranica");
	 
	
bingo.onclick = function() {
		page.instance.napraviBingoStranicu();
}
home.onclick = function() {
		page.instance.napraviGlavnuStranicu();
}
	
}

logoutEvent(){
	let logout = document.getElementById("assideRLogOut");
	logout.onclick = function() {
			user.instance.logoutNow();
		}
}

logRegEvents(){
	let login = document.getElementById("loginDiv"), registerDiv = document.getElementById("regDiv");

login.onclick = function() {
	logining.instance = new Logining();
}
registerDiv.onclick = function() {
		register.instance = new Registracija();
}
}
validateRegEvents(){
	
				
let email = document.getElementById("email"), username = document.getElementById("usernameReg"), password=document.getElementById("passwordReg"), confirm_password=document.getElementById("confirm_password");


username.onkeyup = function() {
		glavniSablon.instance.validirajKorisnickoIme(username);	
}


email.onkeyup =  function() {
		glavniSablon.instance.validirajEmail(email);	
}



confirm_password.onkeyup = function() {
		glavniSablon.instance.confirmPassword(password,confirm_password);	
}
password.onkeyup = function() {
		glavniSablon.instance.confirmPassword(password,confirm_password);	
}


}

validateLogEvents(){
	
	let password = document.getElementById("passwordLog"), username = document.getElementById("usernameLog");


username.onkeyup = function() {
		glavniSablon.instance.validateUsernameLog(username);	
}
password.onkeyup = function() {
		glavniSablon.instance.validatePasswordLog(password);	
}



	
}

}

class FrontComunicationController {

constructor() {
	
this.posaljiServeru('connection');

}

posaljiServeru(pokazivac, prvi, drugi, treci, cetvrti){
	
	

let http = new XMLHttpRequest();
let params;
let url = 'controller.php';
if(pokazivac === 'reg'){
 params = 'pokazivacReg=' + document.getElementById('pokazivacReg').value + '&' + 'usernameReg=' + document.getElementById('usernameReg').value  + '&' + 'email=' + document.getElementById('email').value + '&' + 'passwordReg=' + document.getElementById('passwordReg').value;
}
else if(pokazivac === 'log'){
 params = 'pokazivacLog=' + document.getElementById('usernameLog').value + '&' + 'passwordLog=' + document.getElementById('passwordLog').value;

}
else if(pokazivac === 'proverikorimeLog'){
 params = 'usernameCheckLog=' + document.getElementById('usernameLog').value;

}
else if(pokazivac === 'proverikorime'){
 params = 'usernameCheck=' + document.getElementById('usernameReg').value + '&' + 'usernameReg=' + document.getElementById('usernameReg').value;

}
else if(pokazivac === 'proveriemail'){
 params = 'emailCheck=' + document.getElementById('usernameReg').value + '&' + 'email=' + document.getElementById('email').value;
	
}
else if(pokazivac === 'aktNal'){
	
  let res = window.location.href.split("/?aktivirajNalog=");
	params = 'active=' + res[1];
	
}
else if(pokazivac === 'connection'){

	params = 'connection=test';
	
}
else if(pokazivac === 'vratiRand'){
	params = 'index=' + prvi;

	
}
else if(pokazivac === 'napraviToken'){
	params = 'napraviToken=da'  + '&' + 'microtimeh=' + prvi + '&' + 'stranica=' + drugi+ '&' + 'korisnik=' + treci;

	
}
else if(pokazivac === 'proveriToken'){
	console.log('jebac 2 imekorisnika : ' + prvi+'|');
	console.log('jebac 2 token : ' + drugi+'|');
	console.log('jebac 2 pristup : ' + cetvrti+'|');
	console.log('jebac 2 stranica : ' + treci+'|');
	params = 'proveriToken=da'  + '&' + 'korisnik=' + prvi + '&' + 'token=' + drugi+ '&' + 'stranica=' + treci+ '&' + 'nivoPristupa=' + cetvrti;
}
else{
 params = 'pokazivacGeg=Krmcica';	
}

http.open('POST', url, true);

//Send the proper header information along with the request
http.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
http.onloadstart  = function() {


	 
	   let keeke2 = document.getElementById('loadingCanvas');
if(keeke2){
	keeke2.setAttribute('style','display:block;');
}



	
	



}
http.onreadystatechange = function() {
    if(http.readyState == 4 && http.status == 200) {
 	let today = new Date();
let date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
let time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
let dateTime = time;

	let communicationCommDiv=document.getElementById('communicationCommDiv');

		
	   let keeke2 = document.getElementById('loadingCanvas');
if(keeke2){
	keeke2.setAttribute('style','display:none;');
}
	
        console.log(http.responseText);
		console.log(JSON.parse(http.responseText).parametar);
		
		if(JSON.parse(http.responseText).parametar  === 'daUsername'){
			console.log('taj username je ok.');
			document.brojacHelpIme=1;
				glavniSablon.instance.prikaziRegDugme();	
			document.getElementById('usernameRegLabDown').innerHTML=JSON.parse(http.responseText).info;

		}
		else if(JSON.parse(http.responseText).parametar === 'neUsername'){
			console.log('izaberite drugi username taj neko vec koristi.');
			
				document.brojacHelpIme=0;
				glavniSablon.instance.prikaziRegDugme();
				document.getElementById('usernameRegLabDown').innerHTML=JSON.parse(http.responseText).info;
				}
	
	
		else if(JSON.parse(http.responseText).parametar === 'daEmail'){
			console.log('taj email je ok.');
				document.brojacHelpEmail=1;
				glavniSablon.instance.prikaziRegDugme();
				document.getElementById('emailRegLabDown').innerHTML=JSON.parse(http.responseText).info;
				
		}
		else if(JSON.parse(http.responseText).parametar === 'neEmail'){
			console.log('izaberite drugi email taj neko vec koristi.');
		
			document.brojacHelpEmail=0;
			glavniSablon.instance.prikaziRegDugme();
			document.getElementById('emailRegLabDown').innerHTML=JSON.parse(http.responseText).info;
			
		}
		
		else if(JSON.parse(http.responseText).parametar === 'nalogAktiviran'){


			
				document.getElementById('regDivCont').style.display='block';
				document.getElementById('loginDivCont').style.display='none';
				glavniSablon.instance.removeElement('regDiv');
				document.getElementById('loginDiv').style.width='100%';
				
				
				forntCommController.instance.pomocnikPushState('activate', 'Aktivacija naloga | Blazing Sun', 'https://blazingsun.space/aktivacija-naloga')
				communicationCommDiv.innerHTML='<hr><b style="font-size:10px;">Poruka od servera </b><b style="font-size:10px;">[' + dateTime + ' ] :</b> ' + JSON.parse(http.responseText).info + communicationCommDiv.innerHTML;
				
				}
			else if(JSON.parse(http.responseText).parametar === 'nalogNijeAktiviran'){
		
			
				
				communicationCommDiv.innerHTML='<hr><b style="font-size:10px;">Poruka od servera </b><b style="font-size:10px;">[' + dateTime + ' ] :</b> ' + JSON.parse(http.responseText).info + communicationCommDiv.innerHTML;
				}
				
			else if(JSON.parse(http.responseText).parametar === 'nalogNijeAktiviranGreska'){
		
			
				
				communicationCommDiv.innerHTML='<hr><b style="font-size:10px;">Poruka od servera </b><b style="font-size:10px;">[' + dateTime + ' ] :</b> ' + JSON.parse(http.responseText).info + communicationCommDiv.innerHTML;
				}
			else if(JSON.parse(http.responseText).parametar === 'konekcijaNeuspesna'){
		
			
				
				communicationCommDiv.innerHTML='<hr><b style="font-size:10px;">Poruka od servera </b><b style="font-size:10px;">[' + dateTime + ' ] :</b> ' + JSON.parse(http.responseText).info + communicationCommDiv.innerHTML;
				}
			
			else if(JSON.parse(http.responseText).parametar === 'nePristup'){
		
			
				
				communicationCommDiv.innerHTML='<hr><b style="font-size:10px;">Poruka od servera </b><b style="font-size:10px;">[' + dateTime + ' ] :</b> ' + JSON.parse(http.responseText).info + communicationCommDiv.innerHTML;
				}
			
			else if(JSON.parse(http.responseText).parametar === 'daPristup'){
					let userica = '{"korisnik":"'+ JSON.parse(http.responseText).korisnikR +'","nivopristupa":"'+ JSON.parse(http.responseText).nivoPristupa +'", "logovan":"'+ user.instance.logovan +'","stranica":"'+JSON.parse(http.responseText).stranicaR+'","adresa":"'+JSON.parse(http.responseText).adresa+'","token":"'+JSON.parse(http.responseText).token+'"}';
				
					cookieController.instance.setCookie('documentCookie', userica, 30);
				
					user.instance.korisnik = JSON.parse(http.responseText).korisnikR;
					  user.instance.nivopristupa =JSON.parse(http.responseText).nivoPristupa;
					   user.instance.logovan =user.instance.logovan;
						user.instance.stranica =JSON.parse(http.responseText).stranicaR;
						user.instance.token = JSON.parse(http.responseText).token;
						user.instance.adresa = JSON.parse(http.responseText).adresa;
						user.instance.naslov = JSON.parse(http.responseText).naslov; 	
			
					
					
				
					forntCommController.instance.pomocnikPushState(JSON.parse(http.responseText).stranicaR, JSON.parse(http.responseText).naslov,JSON.parse(http.responseText).adresa);
					
						
						
				communicationCommDiv.innerHTML='<hr><b style="font-size:10px;">Poruka od servera </b><b style="font-size:10px;">[' + dateTime + ' ] :</b> ' + JSON.parse(http.responseText).info + communicationCommDiv.innerHTML;
				}	
			
			else if(JSON.parse(http.responseText).parametar === 'konekcijaUspesna'){
		
			
				
				communicationCommDiv.innerHTML='<hr><b style="font-size:10px;">Poruka od servera </b><b style="font-size:10px;">[' + dateTime + ' ] :</b> ' + JSON.parse(http.responseText).info + communicationCommDiv.innerHTML;
				}		
		else if(JSON.parse(http.responseText).parametar === 'Mail nije poslat'){
		
			
				
				communicationCommDiv.innerHTML='<hr><b style="font-size:10px;">Poruka od servera </b><b style="font-size:10px;">[' + dateTime + ' ] :</b> ' + JSON.parse(http.responseText).info + communicationCommDiv.innerHTML;
				}
		else if(JSON.parse(http.responseText).parametar === 'daTokenUspesan'){
			
			user.instance.logovan = 'da';
			user.instance.token = JSON.parse(http.responseText).token;	
			user.instance.korisnik = JSON.parse(http.responseText).usernameUspeh;
			
			
				let userica = '{"korisnik":"'+ JSON.parse(http.responseText).usernameUspeh +'","nivopristupa":"'+ user.instance.nivopristupa +'", "logovan":"'+ user.instance.logovan +'","stranica":"'+user.instance.stranica+'","adresa":"'+user.instance.adresa+'","token":"'+JSON.parse(http.responseText).token+'"}';
				
			
				cookieController.instance.setCookie('documentCookie', userica, 30);
				 
				
				communicationCommDiv.innerHTML='<hr><b style="font-size:10px;">Poruka od servera </b><b style="font-size:10px;">[' + dateTime + ' ] :</b> ' + JSON.parse(http.responseText).info + communicationCommDiv.innerHTML;
				
					 cookieController.instance.checkCookie(userica,'documentCookie');
				
				}
		else if(JSON.parse(http.responseText).parametar === 'neTokenUspesan'){
		
			
				
				communicationCommDiv.innerHTML='<hr><b style="font-size:10px;">Poruka od servera </b><b style="font-size:10px;">[' + dateTime + ' ] :</b> ' + JSON.parse(http.responseText).info + communicationCommDiv.innerHTML;
				}
				
		
				
				
		else if(JSON.parse(http.responseText).parametar === 'uspesnoLogovanje'){
		
					let xe=window.location.pathname.substr(1);
				
				  user.instance.korisnik = JSON.parse(http.responseText).korisnik;
				  user.instance.nivopristupa = '1';
				  user.instance.logovan = 'da';
				  
				  user.instance.stranica = xe;
				  user.instance.adresa = window.location.href;
				  user.instance.naslov = xe.charAt(0).toUpperCase() + ' | Blazing Sun';
				 

	 
	
				communicationCommDiv.innerHTML='<hr><b style="font-size:10px;">Poruka od servera </b><b style="font-size:10px;">[' + dateTime + ' ] :</b> ' + JSON.parse(http.responseText).info + communicationCommDiv.innerHTML;
				
				glavniSablon.instance.cleanElement('assideR');
				user.instance.srediLoggedIn();
				
				
				
				glavniSablon.instance.napraviHomePremiumSablon();
				
					let d = new Date();
					let n = d.getMilliseconds();
					let stranica = user.instance.stranica;
					let korisnik = JSON.parse(http.responseText).korisnik;
					
				tokenController.instance.napraviToken(n,stranica,korisnik);
				
			
				}
		else if(JSON.parse(http.responseText).parametar === 'neuspesnoLogovanje'){
		
				  user.instance.korisnik = "gost";
				  user.instance.nivopristupa = '0';
				  user.instance.logovan = 'ne';

				communicationCommDiv.innerHTML='<hr><b style="font-size:10px;">Poruka od servera </b><b style="font-size:10px;">[' + dateTime + ' ] :</b> ' + JSON.parse(http.responseText).info + communicationCommDiv.innerHTML;
				
				}	
		else if(JSON.parse(http.responseText).parametar === 'noUsernameLog'){
		
			document.brojacHelpImeLog=0;	
		
			glavniSablon.instance.prikaziLogDugme();
			let labelK2 = document.getElementById('usernameLogLog2');
			glavniSablon.instance.cleanElement('usernameLogLog2');
				console.log(document.brojacHelpImeLog);
				labelK2.innerHTML=JSON.parse(http.responseText).info;
				}
		else if(JSON.parse(http.responseText).parametar === 'yesUsernameLog'){

			document.brojacHelpImeLog=1;
			
			glavniSablon.instance.prikaziLogDugme();

		let labelK2 = document.getElementById('usernameLogLog2');
			glavniSablon.instance.cleanElement('usernameLogLog2');
				console.log(document.brojacHelpImeLog);
				labelK2.innerHTML=JSON.parse(http.responseText).info;
				}		
		else if(JSON.parse(http.responseText).parametar === 'Mail je poslat'){
		
			
				
				communicationCommDiv.innerHTML='<hr><b style="font-size:10px;">Poruka od servera </b><b style="font-size:10px;">[' + dateTime + ' ] :</b> ' + JSON.parse(http.responseText).info + communicationCommDiv.innerHTML;
				}
				
				else if(JSON.parse(http.responseText).parametar === 'dvanaestRandomBrojeva'){
		
				
					bingo.instance.zapocniIgru(JSON.parse(JSON.parse(http.responseText).brojevi));
				console.log(JSON.parse(http.responseText).info);
				}	
		else if(JSON.parse(http.responseText).parametar === 'aktivacijaPoslata'){
		
				document.getElementById('regDivCont').style.display='none';
				glavniSablon.instance.cleanElement('formReg');
				document.getElementById('regDivCont2').style.display='block';
				document.getElementById('loginDivCont2').style.display='none';
				communicationCommDiv.innerHTML='<hr><b style="font-size:10px;">Poruka od servera </b><b style="font-size:10px;">[' + dateTime + ' ] :</b> ' + JSON.parse(http.responseText).info + communicationCommDiv.innerHTML;
				}
	
				
				
		else{
			let aside= document.getElementById('assideL');
		let obavestenje = document.createElement('h3');
			obavestenje.setAttribute('style','float:left;width:100%;');

			obavestenje.innerHTML = http.responseText;
			aside.appendChild(obavestenje);
			glavniSablon.instance.removeElement('formReg');
		}
		
        
    }
}

http.onerror  = function() {
	
	   let keeke2 = document.getElementById('loadingCanvas');
if(keeke2){
		keeke2.setAttribute('style','display:none;');
}
	
}
http.send(params);


			}

pomocnikPushState(prvi,drugi,treci){
	url.instance.push_state(prvi, drugi,treci);
	
}	
}

class Homepage {
	constructor() {
		
		this.napraviHomepage();
	}
	
	napraviHomepage(){
		if(user.instance.isLoggedIn()){
				  
			      glavniSablon.instance.napraviHomePremiumSablon();
		}else{
				glavniSablon.instance.napraviHomeSablon();
		}
	}
}

class Registracija {
	constructor() {
		
		this.napraviRegister();
	}
	
	napraviRegister(){
		if(user.instance.isLoggedIn()){
				  
			     
		}else{
				glavniSablon.instance.napraviReg();
		}
	}
}


class Logining {
	constructor() {
		
		this.napraviRegister();
	}
	
	napraviRegister(){
		if(user.instance.isLoggedIn()){
				  
			     
		}else{
				glavniSablon.instance.napraviLog();
		}
	}
}



const forntCommController = {};
forntCommController.instance = new FrontComunicationController();

const bingo = {};
const homepage = {};
const register ={};
const logining ={};

const cookieController = {};
cookieController.instance = new CookieController('documentCookie',30);

const user = {};
user.instance = new UserController('gost',0,'ne','naslovna','01234567899876543210','https://blazingsun.space/naslovna','Naslovna | Blazing Sun');


console.log('test ssssss123')



const eventController = {};
eventController.instance = new EventController();



const tokenController = {};
tokenController.instance = new TokenController();

const glavniSablon = {};
glavniSablon.instance = new BuildController();

const url = {};
url.instance = new UrlController('naslovna', 'Naslovna | Blazing Sun','https://blazingsun.space/naslovna');	

const page = {};
page.instance = new PageController();

(function(){
	
  var c=document.getElementById('loadingCanvas'),
    ctx=c.getContext('2d'),
    pi = Math.PI,
    xCenter = c.width/2,
    yCenter = c.height/2,
    radius = c.width/6,
    startSize = radius/3,
    num=10,
    posX=[],posY=[],angle,size,i;

  window.setInterval(function() {
    num++;
    ctx.clearRect ( 0 , 0 , xCenter*2 , yCenter*2 );
    for (i=0; i<9; i++){
      ctx.beginPath();
      ctx.fillStyle = 'rgba(69,99,255,'+.1*i+')';
      if (posX.length==i){
        angle = pi*i*.25;
        posX[i] = xCenter + radius * Math.cos(angle);
        posY[i] = yCenter + radius * Math.sin(angle);
      }
      ctx.arc(
        posX[(i+num)%8],
        posY[(i+num)%8],
        startSize/9*i,
        0, pi*2, 1); 
      ctx.fill();
    }
  }, 100);
  
})();