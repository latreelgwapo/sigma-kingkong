var mynode = document.getElementById("div1");

function addElement() {
    var script = mynode.children[1].children[0].value;
    var element = mynode.children[2].children[0].value;
    var main = mynode.children[3].children[0].value;
    var para = "akong ngalan kay " + script + ", " + "akong edad kay " + element + ", " + "akong birthday kay " + main + "."
    document.getElementById("arayko").innerText = para;

}
function remove() {
var hollywood = mynode.children[1].children[0];
mynode.removeChild(hollywood);
}











