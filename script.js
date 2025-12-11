let button1 = document.querySelector('#btn1');
let txt = document.querySelector('#txt1');

button1.addEventListener('click', () => {
    let a = Number(document.querySelector('#inp1').value);
    let b = Number(document.querySelector('#inp2').value);
    let c = a + b;

    txt.innerHTML = "Результат: " + c;
});

