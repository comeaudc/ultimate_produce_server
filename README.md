# Mongoose ODM
- mongoose is a Object Document Mapper

### Mongooose Installation:
-   `npm i mongoose`

### Creating mongoose models (schemas):
1.  `import mongoose from 'mongoose'`
2.  create variable and call a new mongoose schema
    -   `const produceSchema = new mongoose.Schema({})`
3.  Bind schema to model and export by default
    -   `export default mongoose.model("Produce", produceSchema);`
    -   after this ALWAYS refer to the collection by the Key (Produce)