document.getElementById("btnData").addEventListener("click", getUsers);

async function getUsers() {

    const usersDiv = document.getElementById("users");

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        console.log(response);

        if(!response.ok){
            throw new Error("Gagal mendapatkan data");
        }

        const data = await response.json();

        console.log(data);

        usersDiv.innerHTML = "";

        data.forEach(post => {

            usersDiv.innerHTML += `
                <div class="user">
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                </div>
            `;

        });

    }
    catch(error){

        console.error(error);

        usersDiv.innerHTML = `
            <p style="color:red;">
                Ralat sambungan API.
            </p>
        `;

    }
}

