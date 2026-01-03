let noodles = [{id:1,name:"西红柿鸡蛋面",price:3},
    {id:2,name:"藤椒牛肉面",price:4},
    {id:3,name:"老坛酸菜面",price:2},
    {id:4,name:"火鸡面",price:5}];


// 添加泡面
function add() {
    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;
    if (name === "" || price === "") {
        alert("请输入名称和价格");
        return;
    }

    noodles.push({ name: name, price: price });

    show();
}

// 显示全部泡面
function show() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    for (let i = 0; i < noodles.length; i++) {
        list.innerHTML +=
            "<tr>" +
            "<td>" + noodles[i].name + "</td>" +
            "<td>" + noodles[i].price + "</td>" +
            "<td>" +
            "<button onclick='edit(" + i + ")'>修改</button>" +
            "<button onclick='del(" + i + ")'>删除</button>" +
            "</td>" +
            "</tr>";
    }
}

// 删除泡面
function del(index) {
    noodles.splice(index, 1);
    show();
}

// 修改泡面
function edit(index) {
    let newName = prompt("请输入新名称", noodles[index].name);
    let newPrice = prompt("请输入新价格", noodles[index].price);

    if (newName && newPrice) {
        noodles[index].name = newName;
        noodles[index].price = newPrice;
        show();
    }
}

// 查找泡面
function find() {
    let key = document.getElementById("search").value;
    let list = document.getElementById("list");
    list.innerHTML = "";

    for (let i = 0; i < noodles.length; i++) {
        if (noodles[i].name.indexOf(key) !== -1) {
            list.innerHTML +=
                "<tr>" +
                "<td>" + noodles[i].name + "</td>" +
                "<td>" + noodles[i].price + "</td>" +
                "<td>" +
                "<button onclick='edit(" + i + ")'>修改</button>" +
                "<button onclick='del(" + i + ")'>删除</button>" +
                "</td>" +
                "</tr>";
        }
    }
}

