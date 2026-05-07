import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

// KEEP EXISTING DB CONNECTION
const supabaseUrl = 'https://soycboqgfooobkgdcdtc.supabase.co'
const supabaseKey = 'sb_publishable_CedgoK2qSisXKYrsLTwDqg_EgnB467i'
const supabase = createClient(supabaseUrl, supabaseKey)

// DOM Elements
const taskList = document.getElementById('taskList')
const taskInput = document.getElementById('taskInput')
const addTaskBtn = document.getElementById('addTaskBtn')

// ==========================
// READ TASKS
// ==========================
async function getTasks() {
    const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('id', { ascending: true })

    if (error) {
        console.error('Error fetching tasks:', error)
        return
    }

    taskList.innerHTML = ''

    data.forEach(task => {
        const div = document.createElement('div')

        div.style.padding = '15px'
        div.style.marginBottom = '12px'
        div.style.border = '1px solid #ddd'
        div.style.borderRadius = '6px'
        div.style.background = '#fafafa'

        const statusText = task.completed
            ? '✔ Completed'
            : '❌ Incomplete'

        const statusColor = task.completed
            ? 'green'
            : 'red'

        div.innerHTML = `
            <h3 style="margin-bottom:8px;">
                ${task.title}
            </h3>

            <p style="margin-bottom:10px;">
                Status:
                <span style="color:${statusColor};font-weight:bold;">
                    ${statusText}
                </span>
            </p>

            <button
                onclick="toggleTask(${task.id}, ${task.completed})"
                style="
                    padding:8px 14px;
                    margin-right:10px;
                    border:none;
                    background:#004080;
                    color:white;
                    cursor:pointer;
                    border-radius:4px;
                "
            >
                Toggle Complete
            </button>

            <button
                onclick="deleteTask(${task.id})"
                style="
                    padding:8px 14px;
                    border:none;
                    background:#e74c3c;
                    color:white;
                    cursor:pointer;
                    border-radius:4px;
                "
            >
                Delete
            </button>
        `

        taskList.appendChild(div)
    })
}

// ==========================
// CREATE TASK
// ==========================
async function createTask() {
    const title = taskInput.value.trim()

    if (!title) {
        alert('Please enter a task')
        return
    }

    const { error } = await supabase
        .from('tasks')
        .insert([
            {
                title,
                completed: false
            }
        ])

    if (error) {
        console.error('Error creating task:', error)
        return
    }

    taskInput.value = ''
    getTasks()
}

// ==========================
// UPDATE TASK
// ==========================
window.toggleTask = async function(id, currentStatus) {
    const { error } = await supabase
        .from('tasks')
        .update({
            completed: !currentStatus
        })
        .eq('id', id)

    if (error) {
        console.error('Error updating task:', error)
        return
    }

    getTasks()
}

// ==========================
// DELETE TASK
// ==========================
window.deleteTask = async function(id) {
    const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id)

    if (error) {
        console.error('Error deleting task:', error)
        return
    }

    getTasks()
}

// ==========================
// EVENTS
// ==========================
addTaskBtn.addEventListener('click', createTask)

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        createTask()
    }
})

// Initial Load
getTasks()