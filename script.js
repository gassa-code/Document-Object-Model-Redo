let posts = []
let isEditing = false
let editingPostId = null

const postForm = document.getElementById('post-form')
const titleInput = document.getElementById('post-title')
const contentInput = document.getElementById('post-content')
const titleError = document.getElementById('title-error')
const contentError = document.getElementById('content-error')
const postsContainer = document.getElementById('posts-container')
const submitBtn = document.getElementById('submit-btn')
const cancelBtn = document.getElementById('cancel-btn')

const POSTS_STORAGE_KEY = 'personal-blog-posts'

function generateUniqueId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

function getCurrentTimestamp() {
    return new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    })
}

function saveToLocalStorage() {
    localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts))
}

function loadFromLocalStorage() {
    const stored = localStorage.getItem(POSTS_STORAGE_KEY)
    if (stored) {
        posts = JSON.parse(stored)
    }
}

function validateForm() {
    let isValid = true
    titleError.textContent = ''
    contentError.textContent = ''
    
    const title = titleInput.value.trim()
    const content = contentInput.value.trim()
    
    if (!title) {
        titleError.textContent = 'Title is required'
        isValid = false
    }
    
    if (!content) {
        contentError.textContent = 'Content is required'
        isValid = false
    }
    
    return isValid
}

function clearForm() {
    titleInput.value = ''
    contentInput.value = ''
    titleError.textContent = ''
    contentError.textContent = ''
    isEditing = false
    editingPostId = null
    submitBtn.textContent = 'Create Post'
    cancelBtn.style.display = 'none'
}

function displayPosts() {
    postsContainer.innerHTML = ''
    
    if (posts.length === 0) {
        postsContainer.innerHTML = '<p class="no-posts-message">No posts yet. Create your first post above!</p>'
        return
    }
    
    posts.forEach(post => {
        const postEl = document.createElement('div')
        postEl.className = 'post-item'
        postEl.innerHTML = `
            <div class="post-header">
                <h3 class="post-title">${post.title}</h3>
                <span class="post-timestamp">${post.timestamp}</span>
            </div>
            <div class="post-content">${post.content}</div>
            <div class="post-actions">
                <button class="edit-btn" onclick="editPost('${post.id}')">Edit</button>
                <button class="delete-btn" onclick="deletePost('${post.id}')">Delete</button>
            </div>
        `
        postsContainer.appendChild(postEl)
    })
}

function handleSubmit(e) {
    e.preventDefault()
    
    if (!validateForm()) return
    
    const title = titleInput.value.trim()
    const content = contentInput.value.trim()
    
    if (isEditing) {
        // update existing post
        let postIndex = posts.findIndex(p => p.id === editingPostId)
        posts[postIndex].title = title
        posts[postIndex].content = content
        posts[postIndex].timestamp = getCurrentTimestamp() + ' (edited)'
    } else {
        // add new post
        const newPost = {
            id: generateUniqueId(),
            title: title,
            content: content,
            timestamp: getCurrentTimestamp()
        }
        posts.unshift(newPost)
    }
    
    saveToLocalStorage()
    displayPosts()
    clearForm()
    showMessage(isEditing ? 'Post updated!' : 'Post created!')
}

function editPost(id) {
    const post = posts.find(p => p.id === id)
    if (!post) return
    
    titleInput.value = post.title
    contentInput.value = post.content
    isEditing = true
    editingPostId = id
    submitBtn.textContent = 'Update Post'
    cancelBtn.style.display = 'inline-block'
    
    // scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' })
}

function deletePost(id) {
    if (confirm('Delete this post?')) {
        posts = posts.filter(p => p.id !== id)
        saveToLocalStorage()
        displayPosts()
        
        if (isEditing && editingPostId === id) {
            clearForm()
        }
    }
}

function showMessage(msg) {
    const messageDiv = document.createElement('div')
    messageDiv.textContent = msg
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 10px 20px;
        border-radius: 5px;
        z-index: 1000;
    `
    document.body.appendChild(messageDiv)
    setTimeout(() => messageDiv.remove(), 2000)
}

// add search bar
function addSearchBar() {
    const searchDiv = document.createElement('div')
    searchDiv.innerHTML = `
        <input type="text" id="search" placeholder="Search posts..." style="
            width: 70%; 
            padding: 8px; 
            margin: 10px 0; 
            border: 1px solid #ddd; 
            border-radius: 4px;
        ">
        <button onclick="clearSearch()" style="
            padding: 8px 12px; 
            margin-left: 5px; 
            background: #666; 
            color: white; 
            border: none; 
            border-radius: 4px;
        ">Clear</button>
    `
    
    document.querySelector('.posts-section h2').after(searchDiv)
    
    document.getElementById('search').addEventListener('input', function(e) {
        const term = e.target.value.toLowerCase()
        searchPosts(term)
    })
}

function searchPosts(searchTerm) {
    if (!searchTerm) {
        displayPosts()
        return
    }
    
    const filtered = posts.filter(post => 
        post.title.toLowerCase().includes(searchTerm) ||
        post.content.toLowerCase().includes(searchTerm)
    )
    
    postsContainer.innerHTML = ''
    
    if (filtered.length === 0) {
        postsContainer.innerHTML = '<p class="no-posts-message">No posts found.</p>'
        return
    }
    
    filtered.forEach(post => {
        const postEl = document.createElement('div')
        postEl.className = 'post-item'
        postEl.innerHTML = `
            <div class="post-header">
                <h3 class="post-title">${post.title}</h3>
                <span class="post-timestamp">${post.timestamp}</span>
            </div>
            <div class="post-content">${post.content}</div>
            <div class="post-actions">
                <button class="edit-btn" onclick="editPost('${post.id}')">Edit</button>
                <button class="delete-btn" onclick="deletePost('${post.id}')">Delete</button>
            </div>
        `
        postsContainer.appendChild(postEl)
    })
}

function clearSearch() {
    document.getElementById('search').value = ''
    displayPosts()
}

// initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadFromLocalStorage()
    displayPosts()
    addSearchBar()
    
    postForm.addEventListener('submit', handleSubmit)
    
    cancelBtn.addEventListener('click', clearForm)
    
    // clear errors when typing
    titleInput.addEventListener('input', () => titleError.textContent = '')
    contentInput.addEventListener('input', () => contentError.textContent = '')
})
