// cattura elementi
let contactWrapper = document.querySelector('#contactWrapper');
let showHideContactBtn = document.querySelector('#showHideContactBtn');
let addContactBtn = document.querySelector('#addContactBtn');
let name = document.querySelector('#name');
let number = document.querySelector('#number');

// variabile di appoggio
let check = false;

// lista, modifica, elimina, aggiungi

const rubrica = {
    contacts_list : [{contact_name: 'goku', number: 234567},],
    
    show_hide : function(){
        contactWrapper.innerHTML = '';
        this.contacts_list.forEach((contact, index)=>{
            let div = document.createElement('div');
            div.classList.add('card-custom');
            div.innerHTML = `
            <h3 class="fs-1">${contact.contact_name}</h3>
            <h3 class="fs-2">${contact.number}</h3>
            <i class="icon bi bi-pen fs-4"></i>
            <i class="icon bi bi-trash fs-4"></i>
            `;
            contactWrapper.appendChild(div);
            
            let remove = div.querySelector('.bi-trash');
            
            remove.addEventListener('click', ()=>{
                this.contacts_list.splice(index, 1);
                this.show_hide();
            });
            
            let edit = div.querySelector('.bi-pen');
            
            edit.addEventListener('click', ()=>{
                let editName = prompt('inserisci nuovo nome', contact.contact_name);
                let editNumber = prompt('inserisci nuovo numero', contact.number);
                if (editName && editNumber) {
                    this.contacts_list[index].contact_name = editName;
                    this.contacts_list[index].number = editNumber;
                    this.show_hide();
                    
                }  
            })


        });
        
    },

    addContact : function(newName, newNumber){
        if (newName && newNumber){
            this.contacts_list.push({contact_name: newName, number: newNumber})
            this.show_hide();
            if (check = false){
                check = true;
            }
        }
    }
};


showHideContactBtn.addEventListener('click', ()=>{
    if (check == false) {
        rubrica.show_hide();
        check = true;
    }else{
        contactWrapper.innerHTML = '';
        check = false;
    }
})

addContactBtn.addEventListener('click', ()=>{
    rubrica.addContact(name.value, number.value);
    name.value = '';
    number.value = '';
})