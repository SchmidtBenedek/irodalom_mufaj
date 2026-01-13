/**
 * @typedef {{mufaj: string, szerzo1: string, mu1: string, szerzo2?: string, mu2?: string}} IrodalomMufajok tipust definialok
 */

/**
 * @type {IrodalomMufajok[]} az adattomb tipusa
 */
const dataArr = [ //Tombot deklaralok
    { //elso sor objektum
        mufaj: "létértelmező vers", //mufaj tulajdonsag megadasa
        szerzo1: "Kosztolányi Dezső", //szerzo1 tulajdonsag megadasa
        mu1: "Boldog, Szomorú dal", //mu1 tulajdonsag megadasa
        mu2: "Hajnali részegség", //mu2 tulajdonsag megadasa
    },

    { //masodik sor objektum
        mufaj: "kisregény", //mufaj tulajdonsag megadasa
        szerzo1: "Thomas Mann", //szerzo1 tulajdonsag megadasa
        mu1: "Tonio Kröger", //mu1 tulajdonsag megadasa
        mu2: "Mario és a varázsló" //mu2 tulajdonsag megadasa
    },

    { //harmadik sor objektum
        mufaj: "kisregény", //mufaj tulajdonsag megadasa
        szerzo1: "Franz Kafka", //szerzo1 tulajdonsag megadasa
        mu1: "Az átváltozás", //mu1 tulajdonsag megadasa
        
    },

    { //negyedik sor objektum
        mufaj: "regény", //mufaj tulajdonsag megadasa
        szerzo1: "Móricz Zsigmond", //szerzo1 tulajdonsag megadasa
        mu1: "Úri muri", //mu1 tulajdonsag megadasa
        
    },

    { //otodik sor objektum
        mufaj: "regény", //mufaj tulajdonsag megadasa
        szerzo1: "Wass Albert", //szerzo1 tulajdonsag megadasa
        mu1: "Adjátok vissza a hegyeimet", //mu1 tulajdonsag megadasa
        
    },
]

/**
 * @type {{title: string, colspanIsTrue?: boolean}[]} //A fejlecet adattombje
 */
const fejlec = [ //Fejlec tomb deklaralasa

    { // A fejlec elso objektuma
        title: "Műfaj" //Fejlec elso adata
    },

    { // A fejlec masodik objektuma
        title: "Szerző" //Fejlec masodik adata
    },

    { // A fejlec harmadik objektuma
        title: "Mű", //Fejlec harmadik adata
        colspanIsTrue: true // logikai ertek ami kell, hogy tudjuk hol kap colspant a fejlec
    },
]
/**
 * @type {HTMLDivElement} js szekcio
 */
const jsSectionDiv = document.createElement("div"); //divet keszitek
jsSectionDiv.id = "jssection"; //idt adok a divnek
jsSectionDiv.classList.add("hide") //hide osztalyt hozzaadom hogy ne legyen lathato
document.body.appendChild(jsSectionDiv) //bodyhoz csatolom

/**
 * @type {HTMLTableElement} a tablazat
 */
const table = document.createElement("table"); //Letrehozok 1 tablazatot
jsSectionDiv.appendChild(table); //Hozzacsatolom a bodyhoz

/**
 * @type {HTMLTableSectionElement} a tablazat fejlece
 */
const tableHead = document.createElement("thead"); //thead letrehozasa
table.appendChild(tableHead); //thead tablazathoz csatolasa

/**
 * @type {HTMLTableSectionElement} a tablazat törzse
 */

const tableBody = document.createElement("tbody"); //tbody letrehozas
tableBody.id = "jstbody" //idt adok a jstbodynak
table.appendChild(tableBody); //tbody tablazathoz valo satolasa

/**
 * @type {HTMLTableRowElement} fejlec sora
 */

const headRow = document.createElement("tr"); // sor letrehozas a fejlecnek
tableHead.appendChild(headRow); //fejlechez hozzaadas


renderHeader(fejlec, headRow) //Fuggveny hivas, tablazat elkeszul
renderTable(dataArr, tableBody) //Fuggveny hivas, a tablazat torzse elkeszul

/**
 * @type {HTMLFormElement} a kesz javascript form
 */
const jsForm = generateForm(jsSectionDiv) //meghivom es elkeszitem a formot, amit a jsForm valtozoba tarolok es a jsSectionDivbe teszem



/*-----------------EVENT LISTENEREK----------------- */ //A tesztprogi ide is commentet szeretne


/**
 * @type {HTMLSelectElement} a valaszto
 */
const select = document.getElementById("tableselector") //lekerem a selectet
updateSelect(select)

select.addEventListener("change", function(e){ //esememy kezelot keszitek change esemenyre

    /**
     * @type {HTMLSelectElement} a targetben levo select
     */
    const target = e.target //targetet valtozova tarolom
    updateSelect(target)//meghivom a fuggvenyt
    
})

/**
 * 
 * @param {HTMLInputElement} input selectbol az input
 * @returns {void}
 */
function updateSelect(input){ //fuggvenyt keszitek a select kezelesre
    /**
     * @type {HTMLDivElement} jssection divje
     */
    const jssection = document.getElementById("jssection") //elkerem a jssection divet id alapjan

    /**
     * @type {HTMLDivElement} a htmlsection divje
     */
    const htmlsection = document.getElementById("htmlsection") //elkerem a html divet id alapjan

    if(input.value == "jssection"){ //vizsgalom hogy az input erteke "jssection" talan
        jssection.classList.remove("hide") //ha igen leszedem a hide css tulajdonsagot
        htmlsection.classList.add("hide")// es eltuntetem a htmlsectiont
    }
    else if(input.value == "htmlsection"){ //vizsgalom hogy az input erteke "htmlsection" talan
        jssection.classList.add("hide") //ha igen hozzaadom a hide css tulajdonsagot
        htmlsection.classList.remove("hide")// es leszedem a hideot a htmlsectionrol
    }
}

/**
 * @type {HTMLFormElement} a html form
 */
const htmlForm = document.getElementById("htmlform") //elkerem a htmlformot id alapjan

htmlForm.addEventListener("submit", function(e){ //keszitek egy esemenykezelot a form submit esemenyere
    e.preventDefault() //megakadalyozom az alapertelmezett mukodest az urlap submit esemenye soran

    /**
     * @type {HTMLFormElement} a submit esemeny targetje
     */
    const target = e.target //eltarolom az esemeny targetjet egy valtozoba

    /**
     * @type {HTMLInputElement} elso input mezo
     */
    const inputMufaj = target.querySelector("#elso") //elkerem az "id" vel rendeklezo inpoutot a formon belul

    /**
     * @type {HTMLInputElement} masodik input mezo
     */
    const inputSzerzoElso = target.querySelector("#masodik")//elkerem az "id" vel rendeklezo inpoutot a formon belul

    /**
     * @type {HTMLInputElement} harmadik input mezo
     */
    const inputMuElso = target.querySelector("#harmadik") //elkerem az "id" vel rendeklezo inpoutot a formon belul

    /**
     * @type {HTMLInputElement} negyedik input mezo
     */
    const inputSzerzoMasodik = target.querySelector("#negyedik") //elkerem az "id" vel rendeklezo inpoutot a formon belul
    /**
     * @type {HTMLInputElement} otodik input mezo
     */
    const inputMuMasodik = target.querySelector("#otodik") //elkerem az "id" vel rendeklezo inpoutot a formon belul

    if(validateAllField(inputMufaj, inputSzerzoElso, inputMuElso, target)){ //ellenorzom a fuggveny segitsegevel, hogy minden megvan adva
        /**
         * @type {string} az aktualis inputba beirt ertek
         */
        const mufajValue = inputMufaj.value //valtozoba tarolom a valuet
        /**
         * @type {string} az aktualis inputba beirt ertek
         */
        const szerzoElsoValue = inputSzerzoElso.value //valtozoba tarolom a valuet
        /**
         * @type {string} az aktualis inputba beirt ertek
         */
        const muElsoValue = inputMuElso.value //valtozoba tarolom a valuet
        /**
         * @type {string} az aktualis inputba beirt ertek
         */
        const szerzoMasodikValue = inputSzerzoMasodik.value //valtozoba tarolom a valuet
        /**
         * @type {string} az aktualis inputba beirt ertek
         */
        const muMasodikValue = inputMuMasodik.value //valtozoba tarolom a valuet
        /**
         * @type {string} az aktualis inputba beirt ertek
         */

        /**
        * @type {IrodalomMufajok} az uj objektum amiben az input adatok vannak
        */
        const newObj = {} //uj objektumot hozok letre

        newObj.mufaj = mufajValue //beallitom az aktualis tulajdonsagot
        newObj.szerzo1 = szerzoElsoValue //beallitom az aktualis tulajdonsagot
        newObj.mu1 = muElsoValue //beallitom az aktualis tulajdonsagot
        newObj.szerzo2 = szerzoMasodikValue //beallitom az aktualis tulajdonsagot
        newObj.mu2 = muMasodikValue //beallitom az aktualis tulajdonsagot

        /**
         * @type {HTMLTableSectionElement} a htmlsection tbodyja
         */
        const htmlTbody = document.getElementById("htmltbody") //elkerem a htmltbodyt id alapjan

        appendRow(newObj, htmlTbody) //meghivom a hozzaados fuggvenyt
        target.reset() //alaphelyzetbe allitom a targetet

    }
})


jsForm.addEventListener("submit", function(e){ //keszitek egy esemenykezelot a form submit esemenyere
    e.preventDefault() //megakadalyozom az alapertelmezett mukodest az urlap submit esemenye soran

    /**
     * @type {HTMLFormElement} a submit esemeny targetje
     */
    const target = e.target //eltarolom az esemeny targetjet egy valtozoba

    /**
     * @type {HTMLInputElement} elso input mezo
     */
    const inputMufaj = target.querySelector("#elso") //elkerem az "id" vel rendeklezo inpoutot a formon belul

    /**
     * @type {HTMLInputElement} masodik input mezo
     */
    const inputSzerzoElso = target.querySelector("#masodik")//elkerem az "id" vel rendeklezo inpoutot a formon belul

    /**
     * @type {HTMLInputElement} harmadik input mezo
     */
    const inputMuElso = target.querySelector("#harmadik") //elkerem az "id" vel rendeklezo inpoutot a formon belul

    /**
     * @type {HTMLInputElement} negyedik input mezo
     */
    const inputMuMasodik = target.querySelector("#negyedik") //elkerem az "id" vel rendeklezo inpoutot a formon belul

    if(validateAllField(inputMufaj, inputSzerzoElso, inputMuElso, target)){ //ellenorzom
        /**
         * @type {string} az aktualis inputba beirt ertek
         */
        const mufajValue = inputMufaj.value //valtozoba tarolom a valuet
        /**
         * @type {string} az aktualis inputba beirt ertek
         */
        const szerzoElsoValue = inputSzerzoElso.value //valtozoba tarolom a valuet
        /**
         * @type {string} az aktualis inputba beirt ertek
         */
        const muElsoValue = inputMuElso.value //valtozoba tarolom a valuet
        /**
         * @type {string} az aktualis inputba beirt ertek
         */
        const muMasodikValue = inputMuMasodik.value //valtozoba tarolom a valuet


        /**
        * @type {IrodalomMufajok} az uj objektum amiben az input adatok vannak
        */
        const newObj = {} //uj objektumot hozok letre

        newObj.mufaj = mufajValue //beallitom az aktualis tulajdonsagot
        newObj.szerzo1 = szerzoElsoValue //beallitom az aktualis tulajdonsagot
        newObj.mu1 = muElsoValue //beallitom az aktualis tulajdonsagot
        newObj.mu2 = muMasodikValue //beallitom az aktualis tulajdonsagot

        dataArr.push(newObj) //hozzaadom az uj objektumot
        /**
         * @type {HTMLTableSectionElement} a htmlsection tbodyja
         */
        const jsTbody = document.getElementById("jstbody") //elkerem a jstbodyt id alapjan

        renderTable(dataArr, jsTbody) //ujrahivom a fuggvenyt az uj bovitett tablazatert
        target.reset() //alaphelyzetbe allitom a targetet

    }
})



/*--------------------------- FUGGVENYEK ------------------ */ //A tesztprogi ide is commentet szeretne

/**
 * Fuggveny ami kirendereli a tablazat fejlecet
 * @param {{title: string, colspanIsTrue?: boolean}[]} fejlecList a fejlec elemeit tartalmazo tomb 
 * @param {HTMLTableRowElement} parent amihez hozzafuzom majd az elemeket
 * @returns {void}
 */
function renderHeader(fejlecList, parent){ //definialom a renderHeader fuggvenyt
    for(const x of fejlecList){ //vegigiteralok a fejlecLista parameterein
        /**
         * @type {HTMLTableCellElement} a fejlec aktualis cellaja
         */
        const headCell = document.createElement('th') //fejlec aktualis cellajanak letrehozasa
        parent.appendChild(headCell) //hozzacsatolom a fejlechez a cellat
        headCell.innerText = x.title //tartalma meg a tombb aktualis eleme lesz

        if(x.colspanIsTrue){ //Vizsgalom, hogy az aktualis objektumnak a colspanIsTrue erteke milyen, es ha igaz
            headCell.colSpan = 2 //Beallitom a colSpan erteket 2 re
        }
    }
}


/**
 * Uj cellat hozzafuz egy sorhoz es returnol 1 cellat
 * 
 * @param {string} cellContent a cella tartalma
 * @param {HTMLTableRowElement} parent sor amihez hozzafuzesre kerul
 * @returns {HTMLTableCellElement}
 */
function createCell(cellContent, parent){ //fugvenyt keszitek uj cella letrehozashoz
    /**
     * @type {HTMLTableCellElement} a cella
     */
    const cell = document.createElement("td") //letrehozok 1 cellat
    parent.appendChild(cell) //sorzozc hozzafuzom
    cell.innerText = cellContent //tartalom allitasa

    return cell //visszaterek a kesz cellaval
}

/**
 * Elkesziti a tablazat torzset
 * @param {IrodalomMufajok[]} dataArr a tombom amiben vannak a tablazat torzsehez szukseges informaciok
 * @param {HTMLTableSectionElement} tbody a tablazat torzse
 * @returns {void}
 */
function renderTable(dataArr, tbody){  //renderTable fuggvenyt elkeszitem 2 parameterrel
    tbody.innerHTML = "" //uritem a tartalmat

    for(const x of dataArr){ // vegigiteralok az adattomb elemein
        
        /**
         * @type {HTMLTableRowElement} //A megjelenitendo tablazat sora
         */
        const row = document.createElement("tr") //letrehozok 1 sort a tablazatnak
        tbody.appendChild(row) //hozzacsatolom a sort a tablazat torzsehez
        
        createCell(x.mufaj, row) //valtozoba eltarolom az elso cellat
        createCell(x.szerzo1, row) //masodik cella eslo sor
        /**
         * @type {HTMLTableCellElement} elso cella a sroban
         */
        const cell3 = createCell(x.mu1, row) //harmadik cella elso sor

        if(x.mu2){ //vizsgalom, hogy az aktualis objektumnak definialt a mu2 parametere es ha igen
            createCell(x.mu2, row) //cellat elkeszitem
        }
        else { //maskulonben
            cell3.colSpan = 2 //aharmadik cellanak a colSpan erteket 2 re allitom
        }
    }
}



/**
 * Egy form elemet keszit es formhoz csatolja
 * 
 * @param {string} labelText label szovege
 * @param {string} id input idje 
 * @param {string} name neve
 * @param {HTMLFormElement} form urlap
 * @returns {void} 
 */
function createForm(labelText, id, name, form){ //fuggvenyt definialok 4 parameterrel
    
    /**
     * @type {HTMLDivElement} a div amibe tarolva lesz az input es a label
     */
    const formDiv = document.createElement("div") //letrehozok egy divet
    form.appendChild(formDiv) //hgozzacsatolok a formhoz a divet

    /**
     * @type {HTMLLabelElement} a label az input melle
     */
    const label = document.createElement("label") //letrehozok egy labelt
    label.htmlFor = id //nilyen id kell
    label.innerText = labelText //label szoveget allitok
    formDiv.appendChild(label) //a divhez hozzacsatolo
    formDiv.appendChild(document.createElement("br")) //sortores hogy legyen szebb

     /**
     * @type {HTMLInputElement} letrehozott input
     */
    const input = document.createElement("input") //inputot keszitek
    input.id = id //idt allitok
    input.name = name //nevet adok az inputnak
    formDiv.appendChild(input) //divhez csatolom a inputot

    /**
     * @type {HTMLDivElement} letrehozott div errornak
     */
    const error = document.createElement("div") //letrehozok egy divet az errornak
    error.classList.add("error") //hozzaadom az error osztalyt
    formDiv.appendChild(error) //hozzaadom az error divet a mar letrehozott
}

/**
 * Fuggveny ami egy formot hoz letre
 * 
 * @param {HTMLDivElement} section hogy hova hozom letre a formot
 * @returns {HTMLFormElement}
 */
function generateForm(section){ //definialok 1 fuggvenyt 1 parameterrel
    /**
     * @type {HTMLFormElement} a form a javascript tablazatnak
     */
    const jsForm = document.createElement("form")//letrehozom a formot
    jsForm.id = "jsform" //jsform id-t beallitom
    section.appendChild(jsForm) //a jssectiondivhez hozzaadom a formot

    /**
     * @type {{label: string, id: string, name: string}[]} a formfieldek felepiteset tartalmazo tomb
     */
    const formFields = [ //definialok egy tombot
        { //elso objektum
            label: "Műfaj", //label szovege
            id: "elso", //input id
            name: "mufaj" //input name
        },
        { //masodik
            label: "Szerző", //label szovege
            id: "masodik", // input id
            name: "szerzo", //input name
        },
        { //harmadik
            label: "Mű1", //label szovege
            id: "harmadik", //input id
            name: "mu1", //input name
        },
        { //negyedik
            label: "Mű2", //label szovege
            id: "negyedik", //input id
            name: "mu2", // nput name
        },
    ]

    for(const field of formFields){ //vegigmegyek a tombon
        createForm(field.label, field.id, field.name, jsForm) //meghivom a fuggvenyt es elkesziti az aktualis divet a benne levo labellel es inputtal
    }

    /**
     * @type {HTMLButtonElement} gomb az urlap elkuldesehez
     */
    const formGomb = document.createElement("button") //gombot hozok letre
    formGomb.innerText = "Hozzáadás" //Szoveget allitok a gombnak
    jsForm.appendChild(formGomb) //formhoz hozzaadom

    return jsForm //visszaterek az elkeszult jsFormmal
}

/**
 * Tablazathoz hozza fog fuzni 1 sort
 * @param {IrodalomMufajok} newRow az uj hozzaadando sor
 * @param {HTMLTableSectionElement} tableBody tablazat torzse
 * @returns {void}
 */
function appendRow(newRow, tableBody){ //letrehozok a sorhozzaadashoz szukseges fuggvenyt 2 parameterrel
    /**
     * @type {HTMLTableRowElement} a sor amit majd hozzaadok a tablazathoz
     */
    const row = document.createElement("tr") //letrehozom a sort
    tableBody.appendChild(row) //tbodyhoz csatolon
    /**
     * @type {HTMLTableCellElement} elso cella
     */
    const cell1 = createCell(newRow.mufaj, row) //elkeszitem a cellat
    createCell(newRow.szerzo1, row) //elkeszitem a cellat
    createCell(newRow.mu1, row) //elkeszitem a cellat ezt meg valtozoba is tarolom

    if(newRow.szerzo2 || newRow.mu2){ //ha definialva van a szerzo2
        cell1.rowSpan = 2 //cell1 rowSpanjat 2 re allitom

        /**
         * @type {HTMLTableRowElement} masodik sor
         */
        const row2 = document.createElement("tr") //elkeszitem a masodik sort
        tableBody.appendChild(row2) //hozzacsatolom tbodyhoz
        createCell(newRow.szerzo2, row2) //elkeszitem amasoik cellat 

        if(newRow.mu2){ //ha van mu2 elkeszitem azt is
            createCell(newRow.mu2, row2) //elkeszitem azt is
        }
        
    }
    
}

/**
 * Megnezi, hogy nem ures e az input, ha ures hibauzenetet allit es hamissa teszi a validot
 * 
 * @param {HTMLInputElement} input amit validalni kell 
 * @param {string} error uzi ha nem jo a valid
 * @returns {boolean}
 */
function validateField(input, error){ //fuggvenyt keszitek 2 parameterrel

    /**
     * @type {boolean} az aktualis valid erteke
     */
    let valid = true //igazra allitom a valid erteket

    if(input.value == ""){ //vizsgalom, hogy ures e az input
        /**
         * @type {HTMLDivElement} az pelda inputnak a parentdivje
         */
        const inputParent = input.parentElement //elkerem az elemet amiben benne van az input

        /**
         * @type {HTMLDivElement} erroros div
         */
        const errorDiv = inputParent.querySelector(".error") //elso error a diven belul
        errorDiv.innerText = error //szoveget allitok
        valid = false //a valid valtozot hamissa teszem
    }
    return valid //validdal visszaterek ami boolean ertek lesz
}

/**
 * Validalja a bemeneti elemeket, es kiszedi a hibauzeneteket, ha pedig sikertelen a valid ujat rak
 * 
 * @param {HTMLInputElement} inputMufaj a mufaj inputja
 * @param {HTMLInputElement} inputSzerzoElso a szerzoelso inputja
 * @param {HTMLInputElement} inputMuElso a muelso inputja
 * @param {HTMLFormElement} form a form
 * @returns {boolean}
 */
function validateAllField(inputMufaj, inputSzerzoElso, inputMuElso, form){ //fuggvenyt hozok letre 4 parameterrel
    
    /**
     * @type {boolean} kapcsolo ami addig igaz ha mind a 3 kotelezo input ki van toltve
     */
    let valid = true //valid valtozot letrehozok

    
    /**
     * @type {NodeList} az error osztalyokkal rendelkezo elemek listajha
     */
    const errorDivList = form.querySelectorAll(".error") //minden elemet elkerek ami ilyen css osztallyal rendelkezik
    for(const errorDiv of errorDivList){ //vegigmenyek az osszes elemen
        errorDiv.innerText = "" //torlom az aktualis elem szoveget
    }

    if(!validateField(inputMufaj, "Műfaj kitöltáse kötelező")){ //negalom a fuggveny visszateresi erteket, ami ha igaz akkor hamissa teszem es nemtortenik semmi de ha hamis akkor igazza teszem es validot hamisra ateszem

        valid = false //hamisra allitom
    }

    if(!validateField(inputSzerzoElso, "Szerző kitöltése kötelező")){ //negalom a fuggveny visszateresi erteket, ami ha igaz akkor hamissa teszem es nemtortenik semmi de ha hamis akkor igazza teszem es validot hamisra ateszem

        valid = false //hamisra allitom
    }

    if(!validateField(inputMuElso, "Mű1 kitöltése kötelező")){ //negalom a fuggveny visszateresi erteket, ami ha igaz akkor hamissa teszem es nemtortenik semmi de ha hamis akkor igazza teszem es validot hamisra ateszem

        valid = false //hamisra allitom
    }

    return valid //visszaterek a valid bool ertekevel
}