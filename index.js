const e = require('express')
const express = require('express')
const app = express()

app.get('/bmi', (req, res) => {
  const height = Number(req.query.height)
  const weight = Number(req.query.weight)
  if (height > 5){
    newheight = height / 100
  }
  else{
    newheight = height
  }
  if (!isNaN(height) && !isNaN(weight)){
    bmi = weight / (newheight * newheight)
    if (bmi < 18.5) {
      result ="skinny"
    }
    else if (bmi >= 18.5 && bmi < 24.9) {
      result = "normal"
    }
    else if (bmi >= 25 && bmi < 29.9) {
      result = "overweight"
    }
    else {
      result = "obese"
    }
  }
  else{
    result ="error"
  }
  res.json({
    result: result,
    bmi:bmi
  })
})



app.listen(3000, () => {
  console.log('Server is running on port 3000')
})  