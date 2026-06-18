module.exports = async function (context, req) {
  context.res = {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8"
    },
    body: {
      service: "software-automation-tools-functionapp",
      status: "ok",
      message: "Azure Function is running",
      timestamp: new Date().toISOString()
    }
  };
};

