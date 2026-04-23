router.post('/files', createFileController.handle.bind(createFileController));

router.delete('/files/:name', deleteFileController.handle.bind(deleteFileController));