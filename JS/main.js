var productNameInput = document.getElementById('productNameInput');
var productCategoryInput = document.getElementById('productCategoryInput');
var productPriceInput = document.getElementById('productPriceInput');
var productDescriptionInput = document.getElementById('productDescriptionInput');
var productImageInput = document.getElementById('productImageInput');
var searchInput = document.getElementById('searchInput');
var tBody = document.getElementById('tBody');
var addBtn = document.getElementById('addBtn');
var updateBtn = document.getElementById('updateBtn');

var productList = [];
if (localStorage.getItem('productsList')) {
    productList = JSON.parse(localStorage.getItem('productsList'));
    displayProducts(productList);
}


function addProduct() {

    if (validateForm(productNameInput) && validateForm(productCategoryInput) && validateForm(productPriceInput) && validateForm(productDescriptionInput)) {
        // ======================================= add product ===========================================
        var product = {
            pName: productNameInput.value,
            pCategory: productCategoryInput.value,
            pPrice: productPriceInput.value,
            pDescription: productDescriptionInput.value,
            pImage: (productImageInput.files[0]) ? `./images/${productImageInput.files[0].name}` : `../images/team-1.jpg`
        }
        productList.push(product);

        // ========================================== save ===============================================
        localStorage.setItem('productsList', JSON.stringify(productList));

        // ==================================== clear inputs for user ====================================
        clearInputs();

        // ========================================= Display =============================================
        displayProducts(productList);
    }

}

function displayProducts(arr) {

    var cartoona = '';
    for (let index = 0; index < arr.length; index++) {
        cartoona += `
            <tr>
                <td class="h5 pt-3">
                    <div><img src="${arr[index].pImage}" width="150px" alt="${arr[index].pImage} image"></div>
                </td>
                <td class="h5 pt-3">
                    <div class="mt-70">${arr[index].pName}</div>
                </td>
                <td class="h5 pt-3">
                    <div class="mt-70">${arr[index].pCategory}</div>
                </td>
                <td class="h5 pt-3">
                    <div class="mt-70">${arr[index].pPrice}</div>
                </td>
                <td>
                    <div class="mt-70"><button onclick="setFormForUpdate(${productList.indexOf(arr[index])})" class="btn btn-warning">Update</button></div>
                </td>
                <td>
                    <div class="mt-70"><button onclick="deleteProduct(${productList.indexOf(arr[index])})" class="btn btn-danger">Delete</button></div>    
                </td>
            </tr>
        `
    }
    tBody.innerHTML = cartoona;
}

function clearInputs() {
    productNameInput.value = null;
    productCategoryInput.value = null;
    productPriceInput.value = null;
    productDescriptionInput.value = null;
    productImageInput.value = null;
}

function deleteProduct(pIndex) {
    // ====================================== delete product =========================================
    productList.splice(pIndex, 1);

    // ========================================== save ===============================================
    localStorage.setItem('productsList', JSON.stringify(productList));

    // ========================================= Display =============================================
    displayProducts(productList);

}

var editIndex;
function setFormForUpdate(pIndex) {
    // print the old data in the inputs for user to edit
    productNameInput.value = productList[pIndex].pName;
    productCategoryInput.value = productList[pIndex].pCategory;
    productPriceInput.value = productList[pIndex].pPrice;
    productDescriptionInput.value = productList[pIndex].pDescription;
    // disable the delete button until the user finish editing
    var allTableRows = document.querySelectorAll('#tBody tr');
    for (let index = 0; index < allTableRows.length; index++) {
        const element = allTableRows[index];
        element.lastElementChild.firstElementChild.firstElementChild.classList.add('disabled');
    }
    // replace the add btn by the update btn
    addBtn.classList.add('d-none');
    updateBtn.classList.remove('d-none');
    editIndex = pIndex;
}

function updateProduct() {
    if (validateForm(productNameInput) && validateForm(productCategoryInput) && validateForm(productPriceInput) && validateForm(productDescriptionInput)) {
        // ======================================= update product ===========================================
        var product = {
            pName: productNameInput.value,
            pCategory: productCategoryInput.value,
            pPrice: productPriceInput.value,
            pDescription: productDescriptionInput.value,
            pImage: (productImageInput.files[0]) ? `./images/${productImageInput.files[0].name}` : `../images/team-1.jpg`
        }
        // update (override) the product list by the edited data
        productList[editIndex] = product;

        // replace the update btn by the add btn
        updateBtn.classList.add('d-none');
        addBtn.classList.remove('d-none');

        // ========================================== save ===============================================
        localStorage.setItem('productsList', JSON.stringify(productList));

        // ==================================== clear inputs for user ====================================
        clearInputs();

        // ========================================= Display =============================================    
        displayProducts(productList);
    }
}

function searchProduct() {
    var userTxt = searchInput.value;
    var searchList = [];
    for (let index = 0; index < productList.length; index++) {
        if (productList[index].pName.toLowerCase().includes(userTxt.toLowerCase())) {
            searchList.push(productList[index]);
        }
    }
    displayProducts(searchList);
}

var regex = {
    productNameInput: /^[A-Z][a-zA-Z\d-\s_]{1,15}$/,
    productCategoryInput: /(mobile|tv|laptob|clothes|Home|super marhet|book)/i,
    productPriceInput: /^([1-9][0-9]{0,4}|100000)$/,
    productDescriptionInput: /^[a-zA-Z][\w\s-]{1,300}$/
}
function validateForm(elem) {
    var currentElemId = elem.id;
    var currentElemValue = elem.value;
    var alert = elem.nextElementSibling;
    if (regex[currentElemId].test(currentElemValue)) {
        elem.classList.add("is-valid");
        elem.classList.remove("is-invalid");
        alert.classList.remove("d-block");
        alert.classList.add("d-none");

        return true;
    }
    else {
        elem.classList.add("is-invalid");
        elem.classList.remove("is-valid");
        alert.classList.remove("d-none");
        alert.classList.add("d-block");

        return false;
    }
}