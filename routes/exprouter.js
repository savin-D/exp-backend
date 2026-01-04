import {createexp, del, retirve, singleview, update} from '../controller/expensecontroller.js'
import express from 'express'
const route=express.Router()
//instance.httpmethod('path',handler)
route.post('/add',createexp)
route.get('/rt',retirve)
route.get('/single/:id',singleview)
route.delete('/del/:me',del)
route.put('/up/:id',update)

export default route