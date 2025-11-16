import Api from "../ApiUtility/Api";

class TextbinDS {
  constructor() {
    this.api = new Api();
  }

  TB_TEXT_INSERT(requestData) {
    return this.api.postAPI(requestData, '/dev/TextBin_Insert_Text')
      .then(data => {
        console.log("parsed data", data)
        return data;
      })
      .catch(error => {
        console.error('Error during User Authentication API call :', error);
        throw error;
      });
  }

  TB_TEXT_RECEIVE(requestData) {
    return this.api.postAPI(requestData, '/dev/TextBin_Receive_Text')
      .then(data => {
        console.log("parsed data", data)
        return data;
      })
      .catch(error => {
        console.error('Error during User Authentication API call :', error);
        throw error;
      });
  }
}

export default TextbinDS;