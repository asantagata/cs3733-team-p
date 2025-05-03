import { useEffect, useState, FC } from 'react';
import Card from '../components/Card.tsx';
import Button from '../components/Button.tsx';
import Input from '../components/Input.tsx';
import H from '../components/H.tsx';
import { Plus, Minus, CornerDownRight } from 'lucide-react';
import axios from 'axios';

import Pleasant from '../assets/emoji/pleasant.png';
import Wrath from '../assets/emoji/wrath.png';
import Pukwudgie from '../assets/emoji/pukwudgie.png';
import Crying from '../assets/emoji/crying.png';
import Grin from '../assets/emoji/grin.png';
import Pyramid from '../assets/emoji/pyramid.gif';
import Clown from '../assets/emoji/clown.png';
import Singer from '../assets/emoji/singer.gif';
import Metal from '../assets/emoji/metal.png';
import Angel from '../assets/emoji/angel.png';
import Imp from '../assets/emoji/imp.png';
import Robowong from '../assets/emoji/robowong.png';
import Omniman from '../assets/emoji/omniman.png';
import {API_ROUTES} from "common/src/constants.ts";

interface Post {
    id: number;
    post_id?: number
    author: string
    subjectLine: string
    body: string
    createdAt: string
    isComment: boolean
    comments?: Post[]
}


interface PostCollectionProps {
    first: Post
    replies: Post[]
}

const Forum: FC = () => {
    const [posts, setPosts] = useState<Post[]>([]);
    const [mostRecentlyModifiedThreadID, setMostRecentlyModifiedThreadID] = useState(-1);

    const emojiStyling = 'transition-all inline h-[3em] w-[3em] rounded-[25%]';
    const bigEmojiStyling = 'transition-all inline h-[10em] w-[10em] rounded-[25%]';

    const emojis = [
        {name: 'pukwudgie', url: Pukwudgie},
        {name: 'pleasant', url: Pleasant},
        {name: 'wrath', url: Wrath},
        {name: 'crying', url: Crying},
        {name: 'grin', url: Grin},
        {name: 'pyramid', url: Pyramid},
        {name: 'clown', url: Clown},
        {name: 'singer', url: Singer},
        {name: 'metal', url: Metal},
        {name: 'angel', url: Angel},
        {name: 'imp', url: Imp},
        {name: 'robowong', url: Robowong},
        {name: 'omniman', url: Omniman}
    ]

    const getPosts = async () => {
        axios.get(API_ROUTES.FORUM, {
            headers: {
                'Content-Type': 'application/json',
            }
        }).then((response) => setPosts(response.data));
    }

    useEffect(() => {
        /*
        const originalPosts: Post[] = [
            {id: 1, author: 'Kevin', subjectLine: 'I need medicine!', body: 'Hey all, needing medicine badly.\n\nDoes anyone have any?\n\nThx.', originID: -1, time: '2025-05-02T16:30:39.587Z'},
            {id: 2, author: 'Curly Sue', subjectLine: 'I have some', body: 'Hey Kev, what kind do you need?', originID: 1, time: '2025-05-02T16:35:39.587Z'},
            {id: 3, author: 'LittleJoe1', subjectLine: 'Engrossed with folly', body: 'Hi, I\'m young so this is typical, but I wanted to note I\'m engrossed with folly (video games etc.)', originID: -1, time: '2025-05-02T16:40:39.587Z'},
            {id: 4, author: 'Kevin', subjectLine: 'Advil', body: 'Curly, so glad to see you replied. I need advil.\n\nThx.', originID: 1, time: '2025-05-02T16:42:39.587Z'},
        ]
        */
        getPosts();
        //setPosts(originalPosts);
        //setNPosts(originalPosts.length + 1);

    }, [])

    const NewPostForm: FC<{replyToID: number}> = ({replyToID}) => {
        const [showing, setShowing] = useState(replyToID == -1);
        const [preview, setPreview] = useState(false);
        const [postInProgress, setPostInProgress] = useState<Post>({
            id: -1,
            author: '',
            subjectLine: '',
            body: '',
            createdAt: 'Preview',
            isComment: false,
        })

        async function submitPost() {
            const now = new Date();
            now.setHours(now.getHours() - 4); // EST adjustment (we live in massachusetts)
            const nowString = now.toISOString()

            const newPost: Post = {...postInProgress, createdAt: nowString}

            // POST request here
            setPosts([...posts, newPost]);

            const data = JSON.stringify({
                author: newPost.author,
                subjectLine: newPost.subjectLine,
                body: newPost.body,
                createdAt: nowString,
                isComment: false,
            });
            try {
                const res = await axios.post(API_ROUTES.FORUM, data, {
                    headers: {
                        'Content-Type': 'application/json',
                    }
                })
                console.log(res);
            } catch (e) {
                console.log(e)
            }


            //setNPosts(nPosts + 1);
            setPostInProgress({
                id: -1,
                author: '',
                subjectLine: '',
                body: '',
                createdAt: 'Preview',
                isComment: false,
            })
            setShowing(replyToID == -1);
            setMostRecentlyModifiedThreadID(replyToID == -1 ? -1 : replyToID);
            setPreview(false);
            getPosts();
        }

        async function submitComment(id: number) {
            const now = new Date();
            now.setHours(now.getHours() - 4); // EST adjustment (we live in massachusetts)
            const nowString = now.toISOString()

            const newPost: Post = {...postInProgress, createdAt: nowString}

            // POST request here
            setPosts([...posts, newPost]);

            const data = JSON.stringify({
                author: newPost.author,
                subjectLine: newPost.subjectLine,
                body: newPost.body,
                isComment: true,
                post_id: id,
                createdAt: nowString,
            });
            try {
                const res = await axios.post(API_ROUTES.FORUM, data, {
                    headers: {
                        'Content-Type': 'application/json',
                    }
                })
                console.log(res);
            } catch (e) {
                console.log(e)
            }


            //setNPosts(nPosts + 1);
            setPostInProgress({
                id: -1,
                author: '',
                subjectLine: '',
                body: '',
                createdAt: 'Preview',
                isComment: false,
            })
            setShowing(replyToID == -1);
            setMostRecentlyModifiedThreadID(replyToID == -1 ? -1 : replyToID);
            setPreview(false);
            getPosts();
        }

        const originalPost = posts.find((x) => x.id == replyToID);

        return (showing ? <div className={`${replyToID != -1 && 'odd:bg-gray-50 pt-2'} rounded-b-2xl`}>
            {replyToID == -1 && <H variant={5} text='New post' className='px-4 pt-4 pb-2' />}
            <div className='px-4 pb-4 flex gap-2 flex-col'>
                <div className='grid gap-2 grid-cols-2 max-w-100%'>
                    <div className="flex items-center gap-2">
                        <Input type='text' value={postInProgress.author}
                               className='w-full'
                               placeholder='Author'
                               onChange={(e) =>
                                   setPostInProgress({...postInProgress, author: e.target.value})}
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <Input type='text' value={postInProgress.subjectLine}
                               className='w-full'
                               placeholder='Subject'
                               onChange={(e) =>
                                   setPostInProgress({...postInProgress, subjectLine: e.target.value})} />
                    </div>
                </div>
                <Input type='long' value={postInProgress.body}
                       placeholder={replyToID == -1 ? "What's happening?" : originalPost ? `Reply to ${originalPost.author}...` : 'Reply...'}
                       onChange={(e) =>
                           setPostInProgress({...postInProgress, body: e.target.value})} />
                <div className='flex gap-1 items-center overflow-x-auto'>
                    {emojis.map((x) =>
                        <img src={x.url}
                             className={`${emojiStyling} cursor-pointer`}
                             title={`${x.name} emoji`}
                             alt={`${x.name} emoji`}
                             onClick={(e) => {
                                 setPostInProgress({...postInProgress, body: `${postInProgress.body}:${x.name}:`});
                                 setPreview(true);
                                 const target = e.target
                                 if (target instanceof HTMLElement && target.parentElement && target.parentElement.previousSibling instanceof HTMLElement) {
                                     target.parentElement.previousSibling.focus();
                                 }
                             }} />)}
                </div>
            </div>
            <ToggleBar bool={preview} setBool={setPreview} name='preview' />
            {preview && <div className='px-4 pt-4'>
                <Post content={postInProgress} op={replyToID == -1} preview={true} />
            </div>}

            {replyToID == -1 ? <div className='flex justify-end p-4'>
                <Button
                    type="button"
                    variant={'suggested'}
                    text='Post'
                    icon={<Plus />}
                    onClick={() => {
                        submitPost();
                    }}
                />
            </div> : <div className='flex justify-between items-center p-4'>
                <Button
                    type="button"
                    variant='regular'
                    text='Cancel'
                    onClick={() => {
                        setShowing(false);
                    }}
                />
                <Button
                    type="button"
                    variant={'suggested'}
                    text='Reply'
                    icon={<CornerDownRight />}
                    onClick={() => {
                        submitComment(replyToID);
                    }}
                />
            </div>}
        </div> : <div className='flex justify-center p-2'>
            <Button
                type="button"
                variant={'suggested'}
                text='Add a reply'
                icon={<Plus />}
                onClick={() => {
                    setShowing(true);
                }}
            />
        </div>);
    }

    function processBody(body: string) {
        const split = '!EMOJI!'
        return body.replace(new RegExp(split, 'g'), '').split('\n').map((line) => line.length == 0 ? <br/>
            : <p>
                {line.replace(new RegExp(`:(${emojis.map((x) => x.name).join('|')}):`, 'g'),
                    (match, emojiType: string) => `${split}${emojiType}${split}`).split(split)
                    .map((x,i) => (i%2 == 0) ? <span>{x}</span> :
                        <Emoji url={emojis.find((y) => y.name == x)!.url}
                               name={emojis.find((y) => y.name == x)!.name}/>
                    )}
            </p>)
    }

    const Emoji: FC<{name: string, url: string}> = ({name, url}) => {
        const [big, setBig] = useState(false);

        return <img className={big ? bigEmojiStyling : emojiStyling} src={url}
                    title={`${name} emoji`}
                    alt={`${name} emoji`}
                    onClick={() => {setBig(!big)}}/>
    }

    const Post: FC<{content: Post, op: boolean, preview?: boolean}> = ({content, op, preview}) => {
        const dateClass = 'text-sm text-gray-500'

        return <div className={`grid grid-cols-[20%_80%] min-h-[5em] gap-2 mb-2 ${!preview && 'p-4'} ${content.isComment && !preview && 'odd:bg-gray-50'}`}>
            <div className='overflow-x-auto'>
                {content.author.length > 0 ?
                    <H variant={op ? 5 : 6} text={content.author} />
                    : <H variant={op ? 5 : 6} text='No author' className='text-gray-500' />}
                {preview ?
                    <p className={dateClass}>Preview</p> :
                    <div>
                        <p className={dateClass}>{content.createdAt.replace(/(\d+)-0?(\d+)-0?(\d+)T0?(\d+):(\d+):[.\d]+Z/g,
                            (match, year, month, date, hour, minute) =>
                                `${month}/${date}/${year}`)}</p>
                        <p className={dateClass}>{content.createdAt.replace(/(\d+)-0?(\d+)-0?(\d+)T0?(\d+):(\d+):[.\d]+Z/g,
                            (match, year, month, date, hour, minute) =>
                                `${Number(hour) > 12 ? Number(hour) - 12 : hour}:${minute} ${Number(hour) > 12 ? 'PM' : 'AM'}`)}</p></div>}
            </div>
            <div>
                {content.subjectLine.length > 0 ?
                    <H variant={op ? 5 : 6} text={content.subjectLine} className='break-all' />
                    : <H variant={op ? 5 : 6} text='No subject' className='text-gray-500' />}
                <div className='overflow-x-auto'>
                    {processBody(content.body)}
                </div>
            </div>
        </div>
    }

    const ToggleBar: FC<{bool: boolean, setBool: (b: boolean) => void, name: string}> = ({bool, setBool, name}) => {
        return <div className='flex gap-2 text-sm bg-accent-50/25 items-center px-2 py-1 hover:bg-accent-50/50 cursor-default select-none'
                    onClick={() => setBool(!bool)}>
            {bool ? <Minus className='stroke-accent-500' /> : <Plus className='stroke-accent-500' />}
            <p className='text-accent-500'>{bool ? `Hide ${name}` : `Show ${name}`}</p>
        </div>
    }

    const PostCollection: FC<PostCollectionProps> = ({first, replies}) => {
        const [showingReplies, setShowingReplies] = useState(first.id == mostRecentlyModifiedThreadID);
        const nReplies = replies.length;

        return <div>
            <Card>
                <Post content={first} op={true} />
                {nReplies > 0 && <ToggleBar bool={showingReplies} setBool={setShowingReplies} name={`${replies.length} ${replies.length == 1 ? 'reply' : 'replies'}`} />}
                {showingReplies && replies.map((r) => <Post content={r} op={false} />)}
                <NewPostForm replyToID={first.id} />
            </Card>
        </div>
    }

    function reverse(a: Post[]): Post[] {
        const result = [];
        for (let i = a.length - 1; i >= 0; i--) {
            result.push(a[i]);
        }
        return result;
    }

    return (<main className='py-10 w-150 mx-auto'>
        <div className='flex flex-col gap-4 '>
            <Card>
                <NewPostForm replyToID={-1} />
            </Card>
            {reverse(posts).filter((p) => !p.isComment)
                .map((p) => <PostCollection first={p}
                                            replies={posts.filter((r) => r.post_id == p.id)} />)}
        </div>
    </main>)

}

export default Forum;
