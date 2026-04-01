//    VARIABLE DECLARATIONS

// Buttons
let generateBtn = document.getElementById('generateBtn');
let saveBtn = document.getElementById('save');
let rechargeBtn = document.getElementById('load');

// Inputs & selects
let network = document.getElementById('network');
let amount = document.getElementById('amount');
let rechargeCodeInp = document.getElementById('recharge');
let loadInp = document.getElementById('showLoad');
let searchInp = document.getElementById('search');

// Table
let tableBody = document.getElementById('tableBody');


//    GENERATE RECHARGE CODE
function generatedCode() {
    let result = Math.floor(Math.random() * 88808866789);
    rechargeCodeInp.value = result;
}

generateBtn.addEventListener('click', generatedCode);


//    SAVE CARD DATA
let allDetails = [];
saveBtn.addEventListener('click', saveAllData);

function saveAllData() {
    let selectNetwork = network.value;
    let selectAmount = amount.value;
    let newRechargeCode = rechargeCodeInp.value;
    let rechargeCode = '';

    

    if (selectNetwork === '' || selectAmount === '' || newRechargeCode === '') {
        alert('Please fill in all fields!');
        return;
    }

    if (selectNetwork === 'MTN') {
        rechargeCode = '*311*';
    } else if (selectNetwork === 'Airtel') {
        rechargeCode = '*312*';
    } else if (selectNetwork === 'Glo') {
        rechargeCode = '*311*';
    } else if (selectNetwork === '9mobile') {
        rechargeCode = '*313*';
    }

    let finalRechargeCode = `${rechargeCode}${newRechargeCode}#`;

    let newData = {
        network: selectNetwork,
        amount: selectAmount,
        pin: rechargeCode,
        rechargeCode: finalRechargeCode,
        status: 'Unused',
        dateCreated: new Date().toLocaleDateString(),
        dateUsed: 'Not Used Yet'
    };

    allDetails.push(newData);
    displayOnUI();
    saveToLocalStorage();

    alert('Card Data Saved Successfully');

    network.value = '';
    amount.value = '';
    rechargeCodeInp.value = '';
}
//    DISPLAY DATA ON UI IN TABLE
   function displayOnUI() {
    tableBody.innerHTML = '';

    allDetails.forEach((detail, index) => {
        let row = document.createElement('tr');

        row.innerHTML = `
            <th class="sn" scope="row">${index + 1}</th>
            <td>${detail.network}</td>
            <td>${detail.amount}</td>
            <td class="pin">${detail.pin}</td>
            <td class="rech">${detail.rechargeCode}</td>
            <td class="${detail.status === 'Used' ? 'text-success' : 'text-danger'}">
                ${detail.status}
            </td>
            <td class="pin">${detail.dateCreated}</td>
            <td class="pin">${detail.dateUsed}</td>
            <td>
                <button id="btns" class="btn btn-danger" onclick="deleteCard(${index})">
                    Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    });

    displayMobileCards();

}

function displayMobileCards() {
    let mobileHistory = document.getElementById('mobileHistory');
    mobileHistory.innerHTML = '';

    allDetails.forEach((detail, index) => {
        mobileHistory.innerHTML += `
        <div class="card mb-3 shadow-sm">
            <div class="card-body">
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <strong>${detail.network}</strong>
                    <span class="badge ${detail.status === 'Used' ? 'bg-success' : 'bg-danger'}">
                        ${detail.status}
                    </span>
                </div>

                <p class="mb-1"><strong>Amount:</strong> ₦${detail.amount}</p>
                <p class="mb-1"><strong>Recharge Code:</strong> ${detail.rechargeCode}</p>
                <p class="mb-1"><strong>Date Created:</strong> ${detail.dateCreated}</p>
                <p class="mb-2"><strong>Date Used:</strong> ${detail.dateUsed}</p>

                <button class="btn btn-danger btn-sm w-100" onclick="deleteCard(${index})">
                    Delete Card
                </button>
            </div>
        </div>
        `;
    });
}







//    DELETE CARD

function deleteCard(index) {
    allDetails.splice(index, 1);
    saveToLocalStorage();
    displayOnUI();
}



//    RECHARGE CARD

rechargeBtn.addEventListener('click', rechargeCard);

function rechargeCard() {
    let rechargeBtnVal = loadInp.value.trim();
    let found = false;

    allDetails.forEach(card => {
        if (rechargeBtnVal === card.rechargeCode) {
            found = true;

            if (card.status === 'Unused') {
                card.status = 'Used';
                card.dateUsed = new Date().toLocaleString();
                alert(`Recharge Successful with code: ${card.rechargeCode}`);
            } else {
                alert('This card has already been used by you!');
            }
        }
    });

    if (!found) {
        alert('Invalid recharge code!');
    }

    saveToLocalStorage();
    displayOnUI();
    loadInp.value = '';
}



//    SEARCH FUNCTIONALITY

searchInp.addEventListener('input', function () {
    let searchValue = searchInp.value.toLowerCase();

    let filteredCard = allDetails.filter(detail =>
        detail.network.toLowerCase().includes(searchValue)
    );

    tableBody.innerHTML = '';

    filteredCard.forEach((detail, index) => {
        let row = document.createElement('tr');

        row.innerHTML = `
            <th scope="row">${index + 1}</th>
            <td>${detail.network}</td>
            <td>${detail.amount}</td>
            <td>${detail.pin}</td>
            <td>${detail.rechargeCode}</td>
            <td class="${detail.status === 'Used' ? 'text-success' : 'text-danger'}">
                ${detail.status}
            </td>
            <td>${detail.dateCreated}</td>
            <td>${detail.dateUsed}</td>
              <td>
                <button class="btn btn-danger" onclick="deleteCard(${index})">
                    Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    });
});



//    LOCAL STORAGE

function saveToLocalStorage() {
    localStorage.setItem('allDetails', JSON.stringify(allDetails));
}

function getFromLocalStorage() {
    let data = localStorage.getItem('allDetails');
    if (data) {
        allDetails = JSON.parse(data);
        displayOnUI();
    }
}

getFromLocalStorage();






















// //    VARIABLE DECLARATIONS

// // Buttons
// let generateBtn = document.getElementById('generateBtn');
// let rechargeCodeInp = document.getElementById('recharge');









// // Generating Random Recharge Code on click of generate button
// function generatedCode() {
//     let result = Math.floor(Math.random() * 88808866789);
//     rechargeCodeInp.value = result;
// }
// generateBtn.addEventListener('click', generatedCode);


// // Saving All Data on click on save button
// let allDetails = [];
// let saveBtn = document.getElementById('save');
// saveBtn.addEventListener('click', saveAllData)

// function saveAllData() {
//     let rechargeCode = '';
//     let selectNetwork = document.getElementById('network').value;
//     let selectAmount = document.getElementById('amount').value;
//     let newRechargeCode = rechargeCodeInp.value;


//     if (selectNetwork === '' || selectAmount === '' || newRechargeCode === '') {
//         alert('Please fill in all fields!');
//         return;
//     }
//     // Network Selection
//     if (selectNetwork === 'MTN') {
//         rechargeCode = '*310*';
//         console.log(selectNetwork);
//     } else if (selectNetwork === 'Airtel') {
//         rechargeCode = '*312*';
//     } else if (selectNetwork === 'Glo') {
//         rechargeCode = '*311*';
//     } else if (selectNetwork === '9mobile') {
//         rechargeCode = '*313*';
//     }

//     let finalRechargeCode = `${rechargeCode}${newRechargeCode}#`;
//     console.log(finalRechargeCode);
//     console.log(rechargeCode);



//     // Card Details Object to push into array
//     let newData = {
//         network: selectNetwork,
//         amount: selectAmount,
//         pin: rechargeCode,
//         rechargeCode: finalRechargeCode,
//         status: 'Unused',
//         dateCreated: new Date().toLocaleString(),
//         dateUsed: 'Not Used Yet'
//     }
//     allDetails.push(newData)
//     displayOnUI();
//     saveToLocalStorage();
//     getFromLocalStorage();
//     alert('Card Data Saved Successfully');




//     // Clearing input fields after saving
//     network.value = '';
//     amount.value = '';
//     rechargeCodeInp.value = '';

// }




// // Showing all data(new data) in UI under the table
// function displayOnUI() {
//     let tableBody = document.getElementById('tableBody');
//     tableBody.innerHTML = '';

//     allDetails.forEach((detail, index) => {
//         let row = document.createElement('tr');
//         row.innerHTML = `
//             <th scope="row">${index + 1}</th>
//             <td>${detail.network}</td>
//             <td>${detail.amount}</td>
//             <td>${detail.pin}</td>
//             <td>${detail.rechargeCode}</td>
//             <td class="${detail.status === 'Used' ? 'text-success' : 'text-danger'}">${detail.status}</td>
//             <td>${detail.dateCreated}</td>
//             <td>${detail.dateUsed}</td>
//          <td><button class="btn btn-danger" onclick="deleteCard(${index})">Delete</button></td>
//         `;
//         tableBody.appendChild(row);
//     });

// }

// //    Delete Card Function
// function deleteCard(index) {
//     allDetails.splice(index, 1);
//     displayOnUI();

// }


// // Recharge Functionality
// let rechargeBtn = document.getElementById('load');
// let loadInp = document.getElementById('showLoad');

// rechargeBtn.addEventListener('click', rechargeCard);
// function rechargeCard() {
//     let rechargeBtnVal = loadInp.value.trim();

//     allDetails.forEach((card) => {
//      if (rechargeBtnVal === card.rechargeCode) {
//      if (card.status === 'Unused') {
//          card.status = 'Used';
//          card.dateUsed = new Date().toLocaleString();
//         alert(`Recharge Successful with code: ${card.rechargeCode}`);
//         displayOnUI();
//         saveToLocalStorage();
//     } else {
//         alert('This card has already been used by you!');
//      } 
//      } 
//     })
// }


// // Search input functionality
// let searchInp = document.getElementById('search');

// searchInp.addEventListener('input', function(){
//     let searchInpVal = searchInp.value.toLowerCase();

//     let filteredCard = allDetails.filter(detail =>{
//         detail.network.toLowerCase().includes(searchInpVal);
//     })
//             tableBody.innerHTML = '';

//       filteredCard.forEach((detail, i) => {
//      let row = document.createElement('tr');

//         row.innerHTML += `
//             <th scope="row">${index + 1}</th>
//             <td>${detail.network}</td>
//             <td>${detail.amount}</td>
//             <td>${detail.pin}</td>
//             <td>${detail.rechargeCode}</td>
//             <td class="${detail.status === 'Used' ? 'text-success' : 'text-danger'}">
//                 ${detail.status}
//             <td>${detail.dateCreated}</td>
//             <td>${detail.dateUsed}</td>
//             `;
//               tableBody.appendChild(row);
            
//     });



// })







































// // Saving Data to local storage
// function saveToLocalStorage() {
//     localStorage.setItem('allDetails', JSON.stringify(allDetails));
// }

// function getFromLocalStorage() {
//     let data = localStorage.getItem('allDetails');
//     if (data) {
//         allDetails = JSON.parse(data);
//         displayOnUI();
//     }
// }
// getFromLocalStorage()




