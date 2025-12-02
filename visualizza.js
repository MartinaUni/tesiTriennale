
import myJson from './compositori.json' assert {type: 'json'};
//la variabile è stata settata in class.js
var sd=localStorage.getItem("titolo");
var dotrain = true;
var iid = -1;
$("#inbut").click(function() {
    initEmbedding(); 
    var learningR=document.getElementById("lrtxt").textContent;
    var perp=document.getElementById("perptxt").textContent;
    runna(learningR,perp);    
  })

$("#perpA").click(function() {
    var c=document.getElementById("perptxt").textContent;
    var c2=parseInt(c)
    c2=c2+5;
    $(perptxt).html(c2);
  });
$("#perpD").click(function() {
    var c=document.getElementById("perptxt").textContent;
    var c2=parseInt(c)
    c2=c2-5;
    $(perptxt).html(c2);
  });
$("#lrA").click(function() {
    var c=document.getElementById("lrtxt").textContent;
    var c2=parseInt(c)
    c2=c2+100;
    $(lrtxt).html(c2);
  });
$("#lrD").click(function() {
    var c=document.getElementById("lrtxt").textContent;
    var c2=parseInt(c)
    c2=c2-100;
    $(lrtxt).html(c2);
  });
$(window).load(function(){
    initEmbedding(); 
    preProData();
    var learningR=document.getElementById("lrtxt").textContent;
    var perp=document.getElementById("perptxt").textContent;
    runna(learningR,perp);
});
var T, opt;
var Y; //risultato tsne
var data;
var svg;
var gs;
var cs;
function runna(lr,p){
    opt = {epsilon: lr, perplexity: p, dim: 2};
    T = new tsnejs.tSNE(opt); 
    //passaggio dati a tSNE
    T.initDataRaw(data);
    //preparazione del grafico
    drawEmbedding();
    iid = setInterval(step, 1);
}
function updateEmbedding() {
  // nuova soluzione
  var Y = T.getSolution();
  // dopo aver estratto i dati, questi vengono disposti sul piano
  //ss, tx e ty sono variabili che cambiano solo se si fa zoom in sul grafico
  gs.attr("transform", function(d, i) { return "translate(" +
                                          ((Y[i][0]*20*ss + tx) + 400) + "," +
                                          ((Y[i][1]*20*ss + ty) + 400) + ")"; });
}


function initEmbedding() {
  $("#embed").empty();
  var div = d3.select("#embed");
  svg = div.append("svg") 
    .attr("width", 1000)
    .attr("height", 1000);
}


function drawEmbedding() {
    var Y=T.getSolution();
    gs = svg.selectAll(".b")
      .data(data)
      .enter().append("g")
      .attr("class", "u")
    
      
    cs = gs.append("circle")
      .attr("cx", 0)
      .attr("cy", 0)
      .attr("r", 10)
      .attr('stroke-width', 1)
      .attr('stroke', 'black')
      
      .style("fill", function(d,i){
            if (labels[i] == "liszt"){
                    return "red";
            }
            else if(labels[i] == "schubert"){
                    return "green";
            }
            else if(labels[i] == "chopin"){
                    return "grey";
            }
            else if(labels[i] == "bach"){
                    return "orange";
            }
            else if(labels[i] == "beethoven"){
                    return "pink";
            }
        });

    var zoomListener = d3.behavior.zoom()
      .scaleExtent([0.1, 10])
      .center([0,0])
      .on("zoom", zoomHandler);
    zoomListener(svg);
}

var tx=0, ty=0;
var ss=1;
function zoomHandler() {
  tx = d3.event.translate[0];
  ty = d3.event.translate[1];
  ss = d3.event.scale; 
}


function step() {
 
    T.step(); // faccio step
  
    updateEmbedding();
}


var labels = [
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'liszt',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'schubert',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'chopin',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'bach',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
'beethoven',
sd];
var dataok = false;
function preProData() {
  var lines=myJson;
  var lines2 = JSON.parse(localStorage.getItem("ultimo"));
  lines=lines.concat(lines2);
  var raw_data = [];
  dataok = true;
  //si scorre ogni riga
  for(var i=0;i<lines.length;i++) {
    var row = lines[i];
    //il contenuto di ogni riga viene aggiunto a raw_data
    var row2=[];
    for (var ig=0; ig<32; ig++){
        row2[ig]=row[ig];
    }
    var cells=row2;
    var data_point = [];
    for(var j=0;j<cells.length;j++) {
      if(cells[j].length !== 0) {
        data_point.push(parseFloat(cells[j]));
      }
    }
    raw_data.push(data_point);
  }
  data = raw_data; 
}

//creazione leggenda
//impostazione attributi della leggenda: dimensione e colori
    var legendItemSize = 20;
    var legendSpacing = 2;
    var xOffset = 100;
    var yOffset = 20;
    var chartData = [
    {name: "Liszt",color: "red"},
    {name: "Schubert", color: "green"},
    {name: "Chopin", color: "grey"},
    {name: "Bach", color: "orange"},
    {name: "Beethoven",  color: "pink"},
    {name: sd,  color: "black"}
    ];
    var legend = d3
    .select('#legend')
    .append('svg')
                .selectAll('.legendItem')
                .data(chartData);
    
    //creazione item leggenda
    legend
    .enter()
    .append('rect')
    .attr('class', 'legendItem')
    .attr('width', legendItemSize)
    .attr('height', legendItemSize)
    .style('fill', chartData => chartData.color)
    .attr('transform',
                    (d, i) => {
                        var x = xOffset;
                        var y = yOffset + (30 + legendSpacing) * i;
                        return `translate(${x}, ${y})`;
                    });
    
    //creazione label leggenda
    legend
    .enter()
    .append('text')
    .attr('x', xOffset + legendItemSize + 5)
    .attr('y', (d, i) => yOffset + (legendItemSize + 12) * i + 20)
    .text(d => d.name);