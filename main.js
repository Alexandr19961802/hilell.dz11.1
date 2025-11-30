
    const size=10
    const container=document.querySelector(".table")
    const table=document.createElement("table")
    table.style.color="red"
    table.style.textAlign="center"
    for(let i=1;i<=size;i++){
      const tr=document.createElement("tr")
      for(let j=1;j<=size;j++){
        const td=document.createElement("td")
        td.textContent=i*j
        td.style.border="solid 2px black"
        tr.appendChild(td)
      }
      table.appendChild(tr)

    }
    container.appendChild(table)


    