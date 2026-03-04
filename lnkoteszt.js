import { lnko } from "./fuggvenyek.js";

function lnkoTeszt() {
  /*a tobbszorose b-nek*/
  let a = 18;
  let b = 3;
  let eredmeny = lnko(a, b);
  console.assert(eredmeny === 3,`a= ${a}, b=${b}, elvart:3, kapott ${eredmeny}`,);


  /*az a nem tobbszorose b-nek, de az lnko > 1 24,18*/
   a = 24;
   b = 18;
   eredmeny = lnko(a, b);
   console.assert(eredmeny === 6,`a= ${a}, b=${b}, elvart:6, kapott ${eredmeny}`,);

  /*lnko = 1, de az egyik szam sem prim, relativ primek*/
    a =15
    b =14
    eredmeny = lnko(a,b)
    console.assert(eredmeny === 1,`a= ${a}, b=${b}, elvart:1, kapott ${eredmeny}`,);


  /*ket prim*/
    a = 7
    b= 11
    eredmeny = lnko(a,b)
    console.assert(eredmeny === 1,`a= ${a}, b=${b}, elvart:1, kapott ${eredmeny}`,);


  /*ket azonos szam*/
    a = 5
    b = 5
    eredmeny = lnko(a,b)
    console.assert(eredmeny === 5,`a= ${a}, b=${b}, elvart:5, kapott ${eredmeny}`,);


  /*ket negativ szam*/
    a = -10
    b = -5
    eredmeny = lnko(a,b)
    console.assert(eredmeny === 5,`a= ${a}, b=${b}, elvart:5, kapott ${eredmeny}`,);

  /*egyik pozitiv, masik negativ*/
    a = -5
    b = 10
    eredmeny = lnko(a,b)
    console.assert(eredmeny === 5,`a= ${a}, b=${b}, elvart:5, kapott ${eredmeny}`,);

}

lnkoTeszt();


function lnkoTeszt2(){
    const tesztEsetLista = [
        {
            a:18,
            b: 3,
            vart: 3,
            szoveg:"Az a többszöröse a b-nek"
        },
        {
            a:24,
            b:18,
            vart: 6,
            szoveg: "Az a nem többszöröse a b-nek, de az lnko > 1"
        },
        {
            a :15,
            b :14,
            vart:1,
            szoveg: "lnko = 1, de az egyik szam sem prim, relativ primek"


        },
        {
            a : 7,
            b : 11,
            vart: 1,
            szoveg: "ket prim"
        },
        {
            a : -10,
            b : -5,
            vart: 5,
            szoveg: "ket negativ szam"
        },
        {
            a : 5,
            b : 5,
            vart: 5,
            szoveg: "ket azonos szam"
        },
        {
            a:5,
            b:-10,
            vart:5,
            szoveg:"egyik pozitiv, masik negativ"
        }
    ]
    for (let index = 0; index < tesztEsetLista.length; index++) {
        let eredmeny = lnko(tesztEsetLista[i].a, tesztEsetLista[i].b);
    console.assert(eredmeny === tesztEsetLista[i].vart,`a= ${tesztEsetLista[i].a}, b=${tesztEsetLista[i].b}, elvart=${tesztEsetLista[i].vart}, kapott ${eredmeny}`,tesztEsetLista[i].szoveg);
        
    }
    
}
