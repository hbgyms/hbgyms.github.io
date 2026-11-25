import { promises } from 'node:fs';
import { basename } from 'node:path';
import 'dotenv/config';

const accessTokenGitlab = process.env.GITCODE_PAT || '_ckixjRwCU7aQT1aK87XL4oZ';
const owner = 'loveagri';
const repo = 'pic';
const branch = 'main';
const contents = 'contents';
const gitlabRaw = 'https://raw.gitcode.com/';
const baseUrl = 'https://api.gitcode.com/api/v5/repos';

function formUrl(arr, delimiter = '/') {
    return arr.map((item) => item.replaceAll(/^\/|\/$/g, '')).join(delimiter);
}

function generateUrl(filename) {
    filename = basename(filename);
    const currentDate = new Date();
    const currentYear = String(currentDate.getFullYear()).padStart(4, '0');
    const currentMonth = String(currentDate.getMonth() + 1).padStart(2, '0');
    const currentDay = String(currentDate.getDate()).padStart(2, '0');
    const hours = String(currentDate.getHours()).padStart(2, '0');

    const url = formUrl(
        [
            `${ currentYear }-${ currentMonth }-${ currentDay }`,
            hours,
            parseInt((Math.random() * 100000).toString()) + '_' + filename,
        ],
        '/'
    );
    return formUrl([baseUrl, owner, repo, contents, url]);
}

async function uploadImageToGitLab(filePath) {
    var myHeaders = new Headers();
    myHeaders.append('Authorization', `Bearer ${ accessTokenGitlab }`);

    // 读取文件内容
    const fileContent = await promises.readFile(filePath);

    const formData = new FormData();
    formData.set('access_token', accessTokenGitlab);
    formData.set('branch', 'main');
    formData.set('content', fileContent.toString('base64'));
    formData.set('message', 'upload img');

    var requestOptions = {
        method: 'POST',
        headers: myHeaders,
        body: formData,
    };

    let reqPath = generateUrl(filePath);
    console.log(reqPath);
    let res = await fetch(reqPath, requestOptions).then((response) => response.json());
    console.log(res);
    if (res.hasOwnProperty('error_code')) {
        throw new Error('Upload Failed');
    } else {
        return reqPath.split(repo + '/' + contents + '/')[1];
    }
}

const args = process.argv;
const userArgs = args.slice(2);

const picArr = [];
for (const picPath of userArgs) {
    let res = await uploadImageToGitLab(picPath);
    picArr.push(formUrl([gitlabRaw, owner, repo, 'raw', branch, res]));
}

console.log('Upload Success:');
for (const url of picArr) {
    console.log(url);
}
