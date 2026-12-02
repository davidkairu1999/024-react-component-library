import React from 'react'
import {createRoot} from 'react-dom/client'
import {Button, InputField, Card} from 'element-react-kit'
import 'element-react-kit/styles.css'
createRoot(document.getElementById('root')!).render(<Card title="Isolated consumer"><InputField label="Example input"/><Button>Consumed component</Button></Card>)
