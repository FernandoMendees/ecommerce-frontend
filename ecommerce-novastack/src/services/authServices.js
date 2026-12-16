const URL_API = "http:localhost:8080/auth/register";

export async function authRegister(data) {
    try{
        const response = await fetch(URL_API, {
            method: "POST",
            headers: {
                "Content-Type": "application/jason"
            },
            body: JSON.stringify(data)
        });

        if(!response.ok) {
            throw new Error(`[ERRO] Erro no cadastro: ${response.status}`);
        }

    } catch(error) {
        console.log("Erro na requisição");
        throw error;  
    }
}