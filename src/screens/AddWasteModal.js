import React, {useState} from 'react';
import {Modal, TextInput, Button, View, Text, StyleSheet} from 'react-native';

const AddWasteModal = ({
  visible,
  onClose,
  onSubmit,
  formData,
  onInputChange,
}) => {
  const [name, setName] = useState(formData.name);
  const [description, setDescription] = useState(formData.description);
  const [image, setImage] = useState(formData.image);

  const handleSubmit = () => {
    onSubmit({name, description, image, category_id: formData.category_id});
    onClose(); // Close modal after submission
  };

  return (
    <Modal visible={visible} onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <Text style={styles.title}>Add Waste</Text>
        <TextInput
          style={styles.input}
          placeholder="Waste Name"
          value={name}
          onChangeText={text => setName(text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Description"
          value={description}
          onChangeText={text => setDescription(text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Image URL"
          value={image}
          onChangeText={text => setImage(text)}
        />
        <Button title="Submit" onPress={handleSubmit} />
        <Button title="Cancel" onPress={onClose} />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
  },
});

export default AddWasteModal;
