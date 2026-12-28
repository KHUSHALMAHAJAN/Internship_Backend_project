const counter = require('../modules/counter.module.js')

async function generateRollNo(){
    const counterRollno = await counter.findOneAndUpdate(
        { _id: 'studentRollNo' },
        { $inc: { sequence_value: 1 } },
        {
            new: true,
            upsert: true
        }
    )

    return counterRollno.sequence_value
}

module.exports = generateRollNo