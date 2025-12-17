/*
    app.js

*/

const examplesOfGaslighting = [

    {id: 1, description: "Lying about or denying something and refusing to admit the lie even when you show them proof"},
    {id: 2, description: "Insisting that an event or behavior you witnessed never happened and that you're remembering it wrong"},
    {id: 3, description: "Spreading rumours and gossip about you, or telling you that other people are gossiping about you"},
    {id: 4, description: "Changing the subject or refusing to listen when confronted about a lie or other gaslighting"},
    {id: 5, description: "Telling you that you're overreacting when you're not"},
    {id: 6, description: "Blame shifting  in relationships-they deflect responsibility by claiming that if you acted differently, they wouldn't treat you like this, so its your fault"},
    {id: 7, description: "Trying to smooth things over with loving words that don't match their actions"},
    {id: 8, description: "Twisting a story to minimize their abusive behavior"},
    {id: 9, description: 'Minimizing their hurtful behaviors or words by saying "It was just a joke" or "you are way too sensitive"'},
    {id: 10, description: "Separating you from friends and family who might recognize your gaslighting abuse symptoms"}

]



const typesOfGaslighting = [
    {id: 1, type: "Outright Lying", description: "In this type of gaslighting behavior, the abuser lies to their victim even when there's evidence to the contrary"},
    {id: 2, type: "Coercion", description: "Coercive gaslighting involves using force, punishment, or threats to manipulate the victim"},
    {id: 3, type: "Scapegoating", description: "Scapegoat gaslighting is when the gaslighter deflects blame onto someone else to avoid having to take responsibility or to escape damage to their relationship, reputation, or power"},
    {id: 4, type: "Reality Questioning", description: "Also known as reality manipulation, this type of gaslighting is especially harmful to the victim's mental health, because it sows self-doubt and confusion. The abuser insists that the victim is remembering things wrong, or tells them they're crazy because they can't remember an event or conversation—one that actually never took place"},
    {id: 5, type: "Trivializing", description: "This type of gaslighting known as trivializing refers to minimizing or dismissing the victim's feelings, accomplishments, or experiences. Hence, the gaslighter diminishes the victim's self-esteem and makes themselves the arbiter of what is important and meaningful"}


]

function handleListChange () {
    let gaslightingChoice = document.getElementById('gaslightingChoice'); 
    let displayArea = document.getElementById('displayArea');

    if (!gaslightingChoice || !displayArea) {
        
        return;
    }

    let selection = gaslightingChoice.value;

    displayArea.innerHTML = '';

    
    if (selection === "") {
        return;
    }

    const listElement = document.createElement('ul');

    if (selection === "types") {
        

        typesOfGaslighting.forEach(item => {
            const listItem = document.createElement('li');
            listItem.innerHTML = `<strong>${item.type}:</strong> ${item.description}`;
            listElement.appendChild(listItem);
        });

    } else if (selection === "examples") {
        

        examplesOfGaslighting.forEach(item => {
            const listItem = document.createElement('li');
            listItem.textContent= item.description;
            listElement.appendChild(listItem);
        });

    };
    
    if (listElement.children.length > 0) {
        displayArea.appendChild(listElement);
    };


};



document.addEventListener('DOMContentLoaded', () => {

    const quickExit = document.getElementById('quick-exit');
    


    quickExit.addEventListener('click', () => {

        window.location.replace('https://weather.com/');

    });

    


    const gaslightingChoiceElement = document.getElementById('gaslightingChoice');

    if (gaslightingChoiceElement) {
        
        gaslightingChoiceElement.addEventListener('change', handleListChange);
        
        
        handleListChange();

            } 


            const trigger = document.getElementById('pinkFlowersImg');
            const hiddenBox = document.getElementById('hiddenBox');

            trigger.addEventListener('mouseover', ()=>{
                hiddenBox.classList.remove('hidden');
            });

            trigger.addEventListener('mouseout', () => {
                hiddenBox.classList.add('hidden');
            });




        }

    
);