const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333';

// Usuario

export async function buscarPerfil(id, token) {
    const response = await fetch(`${API_URL}/perfil/${id}`,
        {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
    )
    
   return response
}

export async function editarNome(id, nome, token) {
    const response = await fetch(`${API_URL}/perfil/${id}/nome`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                nome: nome
            })
        }
    )

    return response
}

export async function editarBio(id, bio, token) {
    const response = await fetch(`${API_URL}/perfil/${id}/bio`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                bio: bio
            })
        }
    )

    return response
}

export async function editarFoto(id, file, token) {

    const form = new FormData()
    form.append('file', file)

    const response = await fetch(`${API_URL}/perfil/${id}/foto`,
        {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: form
        }
    )

    return response
}

export async function seguirUsuario(idUserFollow, token) {
    const response = await fetch(`${API_URL}/usuarios/${idUserFollow}/seguir`,
        {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }    
    )

    return response
}

export async function deixarDeSeguirUsuario(idUserFollow, token) {
    const response = await fetch(`${API_URL}/usuarios/${idUserFollow}/seguir`,
        {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }    
    )

    return response
}

export async function criarComentario(postId, token, conteudo) {
    const response = await fetch(`${API_URL}/posts/${postId}/comentarios`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                conteudo: conteudo
            })
        }
    )

    return response
}

// /posts/:postId/comentarios/:commentId
export async function excluirComentario(postId, commentId, token) {
    const response = await fetch(`${API_URL}/posts/${postId}/comentarios/${commentId}`,
        {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
    )

    if (!response.ok) {
        throw new Error("Não foi possível excluir o comentário.")
    }

    return response
}

export async function curtirPostagem(postId, token) {
    const response = await fetch(`${API_URL}/posts/${postId}/curtidas`,
        {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
    )

    return response
}

// Login, Registro e Validação

// Login

export async function login(email, senha) {
    
    const response = await fetch(`${API_URL}/login`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: email,
                senha: senha
            })
        }
    )

    return response
}

// Registro

export async function registrar(nome, email, senha) {
    const response = await fetch(`${API_URL}/register`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nome: nome,
                email: email,
                senha: senha
            })
        }
    )

    return response
}

// Validação

export async function validarToken(token) {

    const response = await fetch(`${API_URL}/validate-token`,
        {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
    )

    return response
}



// Postagens

export async function carregarPosts(token) {
    const response = await fetch(`${API_URL}/posts`, 
        {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
    )
    const posts = await response.json()
    
    return posts
}

export async function criarPost(titulo, descricao, token) {
    const response = await fetch(`${API_URL}/posts`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                titulo: titulo,
                descricao: descricao
            })
        }
    )

    if (!response.ok) {
        throw new Error("Não foi possível criar a publicação.");
    }

    const dados = await response.json()
    return dados
}

export async function editarPost(id, titulo, descricao, token) {
    const response = await fetch(`${API_URL}/posts/${id}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                titulo: titulo,
                descricao: descricao
            })
        }
    )

    if (!response.ok) {
        throw new Error("Não foi possível editar a publicação.");
    }
}

export async function deletarPosts(id, token) {
    const response = await fetch(`${API_URL}/posts/${id}`,
        {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
    )

    if (!response.ok) {
        throw new Error("Não foi possível excluir a postagem.")
    }

    return response
}

export async function buscarComentarios(postId, token) {
    const response = await fetch(`${API_URL}/posts/${postId}/comentarios`,
        {
            method:'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
    )

    const data = await response.json()

    return data.comentarios
}