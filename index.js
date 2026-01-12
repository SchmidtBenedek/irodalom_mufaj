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

console.log(jsForm) //itt csak azert logoltatom mert a tesztprog hibat jelez






/**-----------------EVENT LISTENEREK----------------- */

/**
 * @type {HTMLSelectElement} a valaszto
 */
const select = document.getElementById("tableselector") //lekerem a selectet

select.addEventListener("change", function(e){ //esememy kezelot keszitek change esemenyre

    /**
     * @type {HTMLSelectElement} a targetben levo select
     */
    const target = e.target //targetet valtozova tarolom

    /**
     * @type {HTMLDivElement} jssection divje
     */
    const jssection = document.getElementById("jssection") //elkerem a jssection divet id alapjan

    /**
     * @type {HTMLDivElement} a htmlsection divje
     */
    const htmlsection = document.getElementById("htmlsection") //elkerem a html divet id alapjan

    if(target.value == "jssection"){ //vizsgalom hogy a target erteke "js" talan
        jssection.classList.remove("hide") //ha igen leszedem a hide css tulajdonsagot
        htmlsection.classList.add("hide")// es eltuntetem a htmlsectiont
    }
    else if(target.value == "htmlsection"){ //vizsgalom hogy a target erteke "html" talan
        jssection.classList.add("hide") //ha igen hozzaadom a hide css tulajdonsagot
        htmlsection.classList.remove("hide")// es leszedem a hideot a htmlsectionrol
    }
})























/**--------------------------- FUGGVENYEK ------------------ */

/**
 * Fuggveny ami kirendereli a tablazat fejlecet
 * @param {string[]} fejlecList a fejlec elemeit tartalmazo tomb 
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