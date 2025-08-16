//  ========================================
// Start header home Section JS

function getApi() {
    var xhttp = new XMLHttpRequest;

    xhttp.onreadystatechange = function () {

        if (this.readyState == 4 && this.status == 200) {
            var result = this.responseText;
            var mohamed = JSON.parse(result);
            var ali = mohamed.recipes;
            var myText = "";

            for (var i = 0; i < ali.length; i++) {

                var cartoona = ` <div class="col-md-4 text-center text-black mb-5">
                                 <img src="${ali[i].image_url}" class="w-100" style='height:350px'>
                                 <h4>${ali[i].title}</h4>
                                 <h5>${ali[i].publisher}</h5>
                                 </div>`;

                myText = myText + cartoona;

            }

            document.querySelector(".test").innerHTML = myText;

        }
    }

    xhttp.open("GET", "https://forkify-api.herokuapp.com/api/search?q=pizza", "true");
    xhttp.send();

}

getApi();

// End header home Section JS
//  ========================================


//  ========================================
// Start main home Section JS

function gApi() {
    var xhttp = new XMLHttpRequest;

    xhttp.onreadystatechange = function () {

        if (this.readyState == 4 && this.status == 200) {
            var result = this.responseText;
            var mohamed = JSON.parse(result);
            var ali = mohamed.products;
            var myText = "";

            for (var i = 0; i < ali.length; i++) {

                var cartoona = ` <div class="col-md-4 text-center text-black mb-5">
                                 <img src="${ali[i].images[0]}" class="w-100" style='height:350px'>
                                 <h4>${ali[i].title}</h4>
                                 <h5>${ali[i].category}</h5>
                                 <h5>${ali[i].price}$</h5>
                                 <h5>${ali[i].rating} of 10</h5>
                                 </div>`;

                myText = myText + cartoona;

            }

            document.querySelector(".demo").innerHTML = myText;

        }
    }

    xhttp.open("GET", "https://dummyjson.com/products", "true");
    xhttp.send();

}

gApi();

// End main home Section JS
//  ========================================


//  ========================================
// Start Section home Section JS

function tApi() {
    var xhttp = new XMLHttpRequest;

    xhttp.onreadystatechange = function () {

        if (this.readyState == 4 && this.status == 200) {
            var result = this.responseText;
            var mohamed = JSON.parse(result);

            var myText = "";
            for (var i = 0; i < mohamed.length; i++) {

                var cartoona = ` <div class="col-md-4 text-center text-black mb-5">
                                 <img src="${mohamed[i].url}" class="w-100" style='height:350px'>
                                 <h4>${mohamed[i].title}</h4>
                                 <h5>${mohamed[i].id}</h5>
                                 </div>`;

                myText = myText + cartoona;

            }

            document.querySelector(".target").innerHTML = myText;

        }
    }

    xhttp.open("GET", "https://jsonplaceholder.typicode.com/photos", "true");
    xhttp.send();

}

tApi();

// End Section home Section JS
//  ========================================