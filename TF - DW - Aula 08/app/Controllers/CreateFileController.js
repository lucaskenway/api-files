const fs = require('fs');

const path = require('path');

module.exports = (req, res) => {

  const { name, content } = req.body;

  if (!name || !content) {

    return res.status(400).json({ error: 'name and content are required' });

  }

  const filePath = path.join(__dirname, '../../storage', name);

  try {

    fs.writeFileSync(filePath, content);

    res.status(201).json({ message: 'File created successfully' });

  } catch (error) {

    res.status(500).json({ error: 'Failed to create file' });

  }

};