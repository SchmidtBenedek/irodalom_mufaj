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
    },

    { //masodik sor objektum
        mufaj: "kisregény", //mufaj tulajdonsag megadasa
        szerzo1: "Thomas Mann", //szerzo1 tulajdonsag megadasa
        mu1: "Tonio Kröger", //mu1 tulajdonsag megadasa
        szerzo2: "Franz Kafka", //szerzo2 tulajdonsag megadasa
        mu2: "Az átváltozás", //mu2 tulajdonsag megadasa
    },

    { //harmadik sor objektum
        mufaj: "regény", //mufaj tulajdonsag megadasa
        szerzo1: "Móricz Zsigmond", //szerzo1 tulajdonsag megadasa
        mu1: "Úri muri", //mu1 tulajdonsag megadasa
        szerzo2: "Wass Albert", //szerzo2 tulajdonsag megadasa
        mu2: "Adjátok vissza a hegyeimet", //mu2 tulajdonsag megadasa
    },
]

/**
 * @type {string[]} Fejlec tombb
 */
const fejlec = ["Műfaj", "Szerző" ,"Mű"] //fejlec tombbot keszitek es beleteszem a fejlechez szukseges adatokat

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
        headCell.innerText = x //tartalma meg a tombb aktualis eleme lesz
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
        /**
         * @type {HTMLTableCellElement} elso cella a sroban
         */
        const cell1 = createCell(x.mufaj, row) //valtozoba eltarolom az elso cellat
        createCell(x.szerzo1, row) //masodik cella eslo sor
        createCell(x.mu1, row) //harmadik cella elso sor

        if(x.szerzo2 !== undefined && x.mu2 !== undefined){ //vizsgalom, hogy az aktualis objektumnak definialt e a szerzo2 es a mu2 parametere es ha igen
            cell1.rowSpan = 2 //az elso cellanak a rowSpan erteket 2 re allitom
            
            /**
             * @type {HTMLTableRowElement} uj sor
             */
            const row2 = document.createElement("tr") //letrehozom az uj sort
            tbody.appendChild(row2) //tbodyhoz adom

            createCell(x.szerzo2, row2) //es a maradek cellakat elkeszitem
            createCell(x.mu2, row2) //ezt is
        }
    }
}

