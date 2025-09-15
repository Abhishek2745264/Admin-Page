const BaseURL = "https://crudcrud.com/api/cb8ad95993d742848741bb94165abe9c/products";


const form = document.getElementById('product-form');
const productList = document.getElementById('product-list');
const totalValueElement = document.getElementById('total-value');
let totalValue = 0;

document.addEventListener('DOMContentLoaded', () => {
    axios.get(BaseURL)
    .then(res =>  {
        res.data.forEach(product => displayProduct(product));
    })
    .catch(err => console.log(err));
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const price = parseInt(document.getElementById('price').value);
    const name = document.getElementById('name').value;

    const product = {price, name};

    axios.post(BaseURL, product)
    .then(res => {
        displayProduct(res.data);
        form.reset();
    })
    .catch(err => console.log(err));
})

function displayProduct(product) {
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';

    li.innerHTML = `
    &#x20B9;${product.price} - ${product.name}
    <button class = "btn btn-danger btn-sm">Delete</button>
    `;

    li.querySelector('button').addEventListener('click', () => {
        axios.delete(`${BaseURL}/${product._id}`)
            .then(()=> {
                li.remove();
                updateTotal(-product.price);
    })
    .catch(err => console.log(err))
    });
    productList.appendChild(li);
    updateTotal(product.price);
}

function updateTotal(amount) {
    totalValue += amount;
    totalValueElement.innerHTML = `&#x20B9;${totalValue}`;
}

