const fs = require('fs');

const path = require('path');

module.exports = (req, res) => {

  const { name } = req.params;

  const filePath = path.join(__dirname, '../../storage', name);

  try {

    if (fs.existsSync(filePath)) {

      fs.unlinkSync(filePath);

      res.json({ message: 'File deleted successfully' });

    } else {

      res.status(404).json({ error: 'File not found' });

    }

  } catch (error) {

    res.status(500).json({ error: 'Failed to delete file' });

  }

};