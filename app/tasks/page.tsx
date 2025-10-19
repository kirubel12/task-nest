import Header from '@/components/Header'
import Kanban from '@/components/Kanban'
import { Button } from '@/components/ui/button'
import React from 'react'

const TasksPage = () => {
    return (
        <main className="min-h-screen bg-background">
            <Header />
            <div className="container mx-auto py-8">
                <div className="flex items-center justify-between mb-4">
                    <h1 className="text-2xl font-bold">Tasks</h1>
                    <Button>Add Task</Button>
                </div>
                <Kanban />
            </div>
        </main>
    )
}

export default TasksPage