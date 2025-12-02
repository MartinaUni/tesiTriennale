const audioCtx = new (AudioContext)();
var arrFIBIS=[];
var arrFIBIStre=[];
let extractor=null;
var st="";

$(window).load(function(){
    $("#bottone").click(function(){
        //compare popup che avverte l'utente che si sta processando audio mentre il div con il risultato è nascosto
        document.getElementById("popup").style.display="block";
        document.getElementById("container2").style.display="none";
        //estrae value, class e text dell'elemento selezionato
        var selectElement = document.getElementById('selecti');
        output = selectElement.options[selectElement.selectedIndex].getAttribute("value");
        output3=selectElement.options[selectElement.selectedIndex].text;
        output2=selectElement.options[selectElement.selectedIndex].getAttribute("class");
        //inizia ad analizzare audio
        EssentiaWASM().then(wasmModule => {
          extractor = new EssentiaExtractor(wasmModule);
          const buffer = extractor.getAudioBufferFromURL(output, audioCtx).then(analyse);
        });
    });
});


var flattenB=[];
async function analyse(buffer) {
    const arrBuffer =   extractor.audioBufferToMonoSignal(buffer);
    const vect = extractor.FrameGenerator(arrBuffer, 2048, 1024);
    var arrFI=[];
    var fi=0;
    for (var i=0; i<1408; i=i+2){
      var s1=[];
      var a=vect.get(i);
      var b=vect.get(i+1);
      for (var j=0; j<1024; j++){
        var stringa=[];
        stringa[0]=a.get(j);
        s1=s1.concat(stringa);
      }
      for (var j=0; j<1024; j++){
        var stringa=[];
        stringa[0]=b.get(j);
        s1=s1.concat(stringa);
      }
      const spect2 = await extractor.melSpectrumExtractor(s1, 48000);
      arrFI[fi]=spect2;
      fi++;
      //funzione compilation
      if(arrFI.length>646){
        compilation(arrFI);
        return;
      }
    }
}
function f1(amin, S){
    var n5=0;
    var n6=0;
    //tf.maximum(amin,S) restituisce il massimo per ogni valore
    for (let cifra1=0; cifra1<96; cifra1++){
      for (let cifra2=0; cifra2<646; cifra2++){
        let n1=S[cifra1][cifra2];
        if(n1>amin){
          n5++;
          S[cifra1][cifra2]=n1;
        }
        else{
          n6++;
          S[cifra1][cifra2]=amin;
        }
        
      }
    }
    return S;
}
function _tf_log10(lk){
    var denominator = 2.302585092994046;
    var n3=0;
    for (let cifra1=0; cifra1<96; cifra1++){
        for (let cifra2=0; cifra2<646; cifra2++) {
            var hg=Math.log(lk[cifra1][cifra2]);
            lk[cifra1][cifra2]=hg/denominator;
        }
    }
    return lk; 
}
//funzione che salva in local storage l'attivazione, viene creata una variabile di sessione per tenere traccia del nome dell'opera analizzata
async function concatenaz(rc2){
    flattenB=[];
    flattenB=flattenB.concat(rc2);
    let string = JSON.stringify(flattenB);
    //string è l'attivazione del penultimo layer
    localStorage.setItem("ultimo", string);
    //output3 e' il nome del brano
    localStorage.setItem('titolo', output3);
    
}

   
async function compilation(arrFI){
    //ridimensionamento dello spettrogramma da 646z96 a 96x646
    for(var j=0; j<646; j++){
      var f=[];
      for (var is=0; is<96; is++){
        f[is]=arrFI[j][is];
      }
    }
    for(var si=0;si<96; si++){
      arrFIBIStre[si]=[];
      arrFIBIS=[];
      for(var ix=0; ix<646; ix++){
        var value=arrFI[ix];
        arrFIBIS=arrFIBIS.concat(value[si]);
      }
      arrFIBIStre[si]=arrFIBIS;
    }
    //estrazione del massimo max dalla matrice ridimensionata arrFIBIStre
    var max=arrFIBIStre[0][0];
    for (var kk=0; kk<96; kk++){
      for(var hh=0; hh<646; hh++ ){
        if(arrFIBIStre[kk][hh]>max){
          max=arrFIBIStre[kk][hh];
        }
      }
      
    }
    console.log(max);
    var ref=max;
    //denominator e' il risultato del logaritmo in base e di 10
    var denominator = 2.302585092994046;
    var log_spec=arrFIBIStre;
    //di seguito operazioni per cambiare unita' di misura e usare i decibel
    var val1=f1(1e-16, arrFIBIStre);
    var log_spec=arrFIBIStre;
    var val2 = _tf_log10(val1);
    var n7=0;
    for(let cifra1=0; cifra1<96; cifra1++){
      for (let cifra2=0;cifra2<646; cifra2++){
        log_spec[cifra1][cifra2] = 10.0*val2[cifra1][cifra2];
      }
    }
    for(let cifra1=0; cifra1<96; cifra1++){
      for (let cifra2=0;cifra2<646; cifra2++){
        var tr=log_spec[cifra1][cifra2];
        log_spec[cifra1][cifra2] = tr-10*(Math.log(ref)/denominator);
      }
    }
    var max2=log_spec[0][0];
    for(let cifra1=0; cifra1<96; cifra1++){
      for (let cifra2=0;cifra2<646; cifra2++){
        if(max2<log_spec[cifra1][cifra2]){
          max2=log_spec[cifra1][cifra2]
        }
      }
    }
    var mm=max2-80;
    for(let cifra1=0; cifra1<96; cifra1++){
      for (let cifra2=0;cifra2<646; cifra2++){
        var tr=log_spec[cifra1][cifra2];
        if(mm>log_spec[cifra1][cifra2]){
          log_spec[cifra1][cifra2] = mm;
        }
      }
    }
    var flattenA=[];
    //la matrice viene tagliata: si ottiene cosi' una matrice di 96x500, viene poi trasformata in un flatten array
    for (var kk=0; kk<96; kk++){
      var a23=log_spec[kk].slice(0,500);
      flattenA=flattenA.concat(a23);
    } 
    //ogni valore dell'array viene diviso per -80 
    for (var iii=0; iii<48000 ;iii++){
      flattenA[iii]/=-80;
      flattenA[iii]=parseFloat(flattenA[iii]).toPrecision(7)
    }
    //flattenA viene traformato in un tensore4d
    var xs= tf.tensor4d(flattenA,[1,96,500,1],'float32');
    const model = await tf.loadLayersModel('reteDefinitiva/content/drive/MyDrive/reteDefinitiva/model.json');
    //estraggo l'attivazione del penultimo layer
    const rc2 = await tf.model({inputs: model.inputs, outputs:model.layers[18].output}); 
    const layerActivation = rc2.predict(xs);
    //salvo il valore della penultima attivazione
    var c2=layerActivation.dataSync();
    concatenaz(c2);
    //ottengo output della classificazione e lo stampo 
    var risp= await model.predict(xs);
    //il div popup viene nascosto e vengono mostrati i risultati
    document.getElementById("popup").style.display="none";
    document.getElementById("container2").style.display="block";
    risp.array().then(array => {
      var a2=array;
      console.log(a2);      
      var nodoMessImposta=document.getElementById("messImposta");
      nodoMessImposta.firstChild.value = " ";
      var num=Number((a2[0][0]).toFixed(5));
      num=num*100;      
      const xValues = ["Liszt", "Schubert", "Chopin", "Bach", "Beethoven"];
      const yValues = [a2[0][0]*100, a2[0][1]*100, a2[0][2]*100, a2[0][3]*100, a2[0][4]*100];
      const barColors = ["red", "green","blue","orange","brown"];
      Chart.defaults.color = 'black';  
      new Chart("myChart", {
        type: "bar",
        data: {
          labels: xValues,
          datasets: [{
            backgroundColor: barColors,
            data: yValues
          }]
        },
        options: {
          legend: {display: false},
          title: {
            display: true,
            text: "Prediction",
            fontSize:30
          },
          scales: {
            xAxes: [{
                ticks: {
                    fontSize: 30
                }
            }],
            yAxes: [{
                ticks: {
                    fontSize: 30
                }
            }]
        }
        },
      });
      //riempimento dei div vuoti con i relativi risultati
      var nodoTesto = document.createTextNode("Liszt: "+num+"%");
	  nodoMessImposta.replaceChild(nodoTesto, nodoMessImposta.firstChild );
      var nodoMessImposta2=document.getElementById("messImposta2");
      nodoMessImposta2.firstChild.value = " ";
      num=Number((a2[0][1]).toFixed(5));
      num=num*100;
      var nodoTesto2 = document.createTextNode("Schubert: "+num+"%");
	  nodoMessImposta2.replaceChild(nodoTesto2, nodoMessImposta2.firstChild );
      var nodoMessImposta3=document.getElementById("messImposta3");
      nodoMessImposta3.firstChild.value = " ";
      num=Number((a2[0][2]).toFixed(5));
      num=num*100;
      var nodoTesto3 = document.createTextNode("Chopin: "+num+"%");
	  nodoMessImposta3.replaceChild(nodoTesto3, nodoMessImposta3.firstChild );
      var nodoMessImposta4=document.getElementById("messImposta4");
      nodoMessImposta4.firstChild.value = " ";
      num=Number((a2[0][3]).toFixed(5));
      num=num*100;
      var nodoTesto4 = document.createTextNode("Bach: "+num+"%");
	  nodoMessImposta4.replaceChild(nodoTesto4, nodoMessImposta4.firstChild );
      var nodoMessImposta5=document.getElementById("messImposta5");
      nodoMessImposta5.firstChild.value = " ";
      num=Number((a2[0][4]).toFixed(5));
      num=num*100;
      var nodoTesto5 = document.createTextNode("Beethoven: "+num+"%");
		  nodoMessImposta5.replaceChild(nodoTesto5, nodoMessImposta5.firstChild );
      //in base al compositore analizzato, output2, compare la descrizione:
      if(output2=="liszt"){
        document.getElementById("liszt1").style.display="block";
        document.getElementById("schubert1").style.display="none";
        document.getElementById("chopin1").style.display="none";
        document.getElementById("bach1").style.display="none";
        document.getElementById("beethoven1").style.display="none";
      }
      if(output2=="schubert"){
        document.getElementById("liszt1").style.display="none";
        document.getElementById("schubert1").style.display="block";
        document.getElementById("chopin1").style.display="none";
        document.getElementById("bach1").style.display="none";
        document.getElementById("beethoven1").style.display="none";
      }
      if(output2=="chopin"){
        document.getElementById("liszt1").style.display="none";
        document.getElementById("schubert1").style.display="none";
        document.getElementById("chopin1").style.display="block";
        document.getElementById("bach1").style.display="none";
        document.getElementById("beethoven1").style.display="none";
      }
      if(output2=="bach"){
        document.getElementById("liszt1").style.display="none";
        document.getElementById("schubert1").style.display="none";
        document.getElementById("chopin1").style.display="none";
        document.getElementById("bach1").style.display="block";
        document.getElementById("beethoven1").style.display="none";
      }
      if(output2=="beethoven"){
        document.getElementById("liszt1").style.display="none";
        document.getElementById("schubert1").style.display="none";
        document.getElementById("chopin1").style.display="none";
        document.getElementById("bach1").style.display="none";
        document.getElementById("beethoven1").style.display="block";
      }
      if(output2!="liszt" && output2!="schubert" && output2!="chopin" && output2!="bach" && output2!="beethoven"){
        document.getElementById("liszt1").style.display="none";
        document.getElementById("schubert1").style.display="none";
        document.getElementById("chopin1").style.display="none";
        document.getElementById("bach1").style.display="none";
        document.getElementById("beethoven1").style.display="none";
      }

    });
}
  